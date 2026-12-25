import { describe, expect, it } from 'vitest';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const readJson = (path: string) => JSON.parse(readFileSync(resolve(root, path), 'utf8'));

describe('OpenAI and Claude plugin bundles', () => {
  it('uses the required manifest location and production listing metadata', () => {
    const manifest = readJson('.codex-plugin/plugin.json');

    expect(manifest.name).toBe('vugola');
    expect(manifest.mcpServers).toBe('./.mcp.json');
    expect(manifest.interface.displayName).toBe('Vugola');
    expect(manifest.interface.shortDescription.length).toBeLessThanOrEqual(30);
    expect(manifest.interface.defaultPrompt.length).toBeGreaterThan(0);
    expect(manifest.interface.defaultPrompt.length).toBeLessThanOrEqual(3);
    expect(manifest.interface.websiteURL).toBe('https://www.vugola.com/mcp');
    expect(manifest.interface.supportURL).toBe('https://www.vugola.com/contact');
    expect(manifest.interface.privacyPolicyURL).toBe('https://www.vugola.com/privacy-policy');
    expect(manifest.interface.termsOfServiceURL).toBe('https://www.vugola.com/terms-of-service');
    expect(existsSync(resolve(root, manifest.interface.composerIcon))).toBe(true);
    expect(existsSync(resolve(root, manifest.interface.logo))).toBe(true);
    expect(manifest.interface.screenshots).toEqual([]);
  });

  it('points only at the universal production OAuth MCP', () => {
    const config = readJson('.mcp.json');
    expect(Object.keys(config)).toEqual(['vugola']);
    const server = config.vugola;

    expect(server).toEqual({
      type: 'http',
      url: 'https://www.vugola.com/api/mcp',
      oauth_resource: 'https://www.vugola.com/api/mcp',
    });
  });

  it('does not ship a fabricated OpenAI app id', () => {
    const manifest = readFileSync(resolve(root, '.codex-plugin/plugin.json'), 'utf8');
    const mcp = readFileSync(resolve(root, '.mcp.json'), 'utf8');

    expect(`${manifest}\n${mcp}`).not.toMatch(/plugin_asdk_app_|asdk_app_|templated_apps_|connector_[a-f0-9]+/);
  });

  it('uses Claude\'s native plugin layout and the production OAuth connector', () => {
    const manifest = readJson('.claude-plugin/plugin.json');

    expect(manifest).toMatchObject({
      name: 'vugola',
      displayName: 'Vugola',
      version: '1.4.0',
      skills: './skills/',
      mcpServers: './claude.mcp.json',
      homepage: 'https://www.vugola.com/mcp',
      repository: 'https://github.com/VCoder25/vugola-mcp',
    });

    expect(readJson('claude.mcp.json')).toEqual({
      mcpServers: {
        vugola: {
          type: 'http',
          url: 'https://www.vugola.com/api/mcp',
        },
      },
    });
  });

  it('can be added as a Claude marketplace from the public repository', () => {
    const manifest = readJson('.claude-plugin/plugin.json');
    const marketplace = readJson('.claude-plugin/marketplace.json');

    expect(marketplace).toMatchObject({
      name: 'vugola-plugins',
      owner: {
        name: 'Vugola LLC',
        email: 'support@vugola.com',
        url: 'https://www.vugola.com',
      },
      plugins: [
        {
          name: 'vugola',
          displayName: 'Vugola',
          source: './',
          version: manifest.version,
          description: manifest.description,
          author: {
            email: 'support@vugola.com',
            url: 'https://www.vugola.com',
          },
          homepage: 'https://www.vugola.com/mcp',
          category: 'Marketing',
          strict: true,
        },
      ],
    });
  });

  it('keeps directory and cursor manifests on www.vugola.com while preserving the hosted MCP endpoint', () => {
    const directoryPlugin = readJson('plugins/vugola/.claude-plugin/plugin.json');
    expect(directoryPlugin).toMatchObject({
      author: { email: 'support@vugola.com', url: 'https://www.vugola.com' },
      homepage: 'https://www.vugola.com/mcp',
      privacyPolicyUrl: 'https://www.vugola.com/privacy-policy',
      termsOfServiceUrl: 'https://www.vugola.com/terms-of-service',
      supportUrl: 'https://www.vugola.com/contact',
      documentationUrl: 'https://www.vugola.com/mcp',
    });
    expect(readJson('plugins/vugola/.mcp.json')).toEqual({
      mcpServers: {
        vugola: { type: 'http', url: 'https://www.vugola.com/api/mcp' },
      },
    });
    expect(readJson('.cursor-plugin/plugin.json')).toMatchObject({
      author: { email: 'vadim@vugola.com' },
      homepage: 'https://www.vugola.com/mcp',
    });
    expect(readJson('plugin.json')).toMatchObject({
      version: '1.4.3',
      author: { email: 'vadim@vugola.com', url: 'https://www.vugola.com' },
      homepage: 'https://www.vugola.com/mcp',
    });
    expect(readJson('plugin.json').description).not.toContain('vugolaai.com');
    expect(readJson('mcp.json')).toMatchObject({
      mcpServers: {
        vugola: { url: 'https://www.vugola.com/api/mcp' },
      },
    });
  });

  it('uses the furry Vugo from the website and iPhone app in both the directory plugin and shared assets', () => {
    const sha256 = (path: string) =>
      createHash('sha256')
        .update(readFileSync(resolve(root, path)))
        .digest('hex');

    expect(sha256('assets/logo.png')).toBe('09b620bebb886e6d789188caa3d1c5df2706f1fc84485a036a8a3455d68d894e');
    // The same picture at 400 x 400, for the listing.
    expect(sha256('plugins/vugola/.claude-plugin/icon.png')).toBe(
      'c6efbc5d98d86e17b9430ce00874f0f9495effc165b973e603fe4688dadfeb34',
    );
  });

  it('keeps the listing icon small', () => {
    // Claude's directory scans every file as text. The 1.6 MB icon in 769bfef held enough random
    // bytes that some read as a shell command, and the version was refused.
    const icon = readFileSync(resolve(root, 'plugins/vugola/.claude-plugin/icon.png'));

    expect(icon.length).toBeLessThan(100_000);
    expect(icon.toString('latin1')).not.toMatch(/curl|wget|npx|uvx|bash|sh\s*\||\|\s*sh|eval|iex|iwr/i);
  });

  it('documents every hosted Vugola tool for Claude', () => {
    const skill = readFileSync(resolve(root, 'skills/vugola/SKILL.md'), 'utf8');
    const hostedTools = [
      'clip_video',
      'get_clip_status',
      'get_usage',
      'caption_video',
      'download_clip',
      'schedule_post',
      'list_scheduled_posts',
      'cancel_scheduled_post',
      'list_automation_destinations',
      'resolve_automation_channel',
      'create_automation',
      'list_automations',
      'get_automation',
      'update_automation',
      'pause_automation',
      'resume_automation',
      'delete_automation',
    ];

    for (const tool of hostedTools) expect(skill).toContain(`\`${tool}\``);
    expect(skill).toContain('up to 20 minutes');
    expect(skill).not.toContain('5 minutes or less');
    expect(skill).toContain('Channel automations require a Creator or Agency workspace owner.');
    expect(skill).toContain(
      'Before calling `schedule_post`, show the final preview and confirm the platform, final caption and title, selected authorized media, and exact date, time, and timezone with the user.',
    );
  });

  it('describes in the directory plugin the tools its connections get, and no others', () => {
    const skill = readFileSync(resolve(root, 'plugins/vugola/skills/vugola/SKILL.md'), 'utf8');
    const readme = readFileSync(resolve(root, 'plugins/vugola/README.md'), 'utf8');
    const tools = [
      'clip_video', 'caption_video', 'get_clip_status', 'download_clip', 'get_usage',
      'schedule_post', 'list_scheduled_posts', 'cancel_scheduled_post',
      'list_automation_destinations', 'resolve_automation_channel', 'create_automation', 'list_automations',
      'get_automation', 'update_automation', 'pause_automation', 'resume_automation', 'delete_automation',
      'list_clipping_projects', 'upload_video', 'finish_video_upload', 'open_video_upload',
      'get_clip_edit', 'edit_clip', 'export_clip_edit', 'get_analytics',
      'list_calendar', 'schedule_posts', 'update_scheduled_post', 'retry_post',
      'list_generations', 'get_generation', 'list_generation_models',
    ];
    const named = new Set([...skill.matchAll(/`([a-z]+(?:_[a-z]+)+)`/g)].map(([, name]) => name));
    const words = ['upload_id', 'clip_id', 'include_words'];

    expect([...named].filter((name) => !words.includes(name)).sort()).toEqual([...tools].sort());
    // Claude's directory doesn't list software that makes media with AI, and these connections can't do it. They can look at
    // what the user made on the website, so both files say that is all.
    expect(skill).toContain('These tools only look.');
    expect(readme).toContain('The plugin only looks. It makes no images or video.');
    for (const text of [skill, readme]) expect(text).not.toMatch(/AI Edit|dead space|generate_(?:image|video)|make_film/i);
    // The directory refuses any text change while these files hold web addresses or commands. The links are in plugin.json.
    for (const text of [skill, readme]) expect(text).not.toMatch(/https?:|www\.|\.com\b|\]\(|```|\b(?:curl|wget|npm|npx|download|install)\b/i);
  });
});
