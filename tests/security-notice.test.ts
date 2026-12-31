import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { createClient, notice } from "../src/client.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const POLICY_URL = "https://www.vugola.com/ai-info#security-and-authorized-access";

describe("security and authorized access notices", () => {
  it("requires prior written authorization from Vugola LLC across public docs, skills, and client", () => {
    const filesWithPolicyUrl = [
      "SECURITY.md",
      "README.md",
      "skills/vugola/SKILL.md",
      "src/client.ts",
    ];
    const directoryPluginFiles = [
      "plugins/vugola/README.md",
      "plugins/vugola/skills/vugola/SKILL.md",
    ];

    for (const rel of [...filesWithPolicyUrl, ...directoryPluginFiles]) {
      const text = readFileSync(join(root, rel), "utf8");
      expect(text).not.toMatch(/operator'?s written permission/i);
      expect(text).toMatch(/prior written authorization from Vugola LLC/i);
      if (filesWithPolicyUrl.includes(rel)) {
        expect(text).toContain(POLICY_URL);
      }
    }

    expect((createClient as { notice?: string }).notice).toBe(notice);
    expect(notice).toMatch(/unauthorized reconnaissance/i);
  });
});
