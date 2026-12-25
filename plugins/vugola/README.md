# Vugola for Claude

Vugola turns long videos into short, captioned clips for social media, right from Claude. Give it a link or a file. It finds the strongest moments, adds captions and gives you finished clips. You can then fix a clip, post it to your accounts and see how it did.

## What you can do

- **Clip a long video** from a public link or from a file on your computer.
- **Add captions** to a whole video without cutting it.
- **Change a finished clip.** Fix a caption word, switch the caption style, trim the start or end, move the crop, or change the shape to 9:16, 1:1 or 16:9. The original clip and earlier versions are kept.
- **Find your clips** from earlier projects and get fresh download links.
- **Schedule posts** to one or several connected accounts, move or cancel them, and retry one that failed.
- **See how your posts did** compared with the period before.
- **Automate a channel.** Vugola watches a YouTube channel, clips new uploads and schedules the clips.

## Try asking

- "Turn this interview into vertical clips with captions." Add the link.
- "Clip the podcast episode in my Downloads folder."
- "Fix the misspelled name in the captions of my last clip and make it square."
- "Schedule this clip to TikTok and YouTube tomorrow at 6 pm."
- "How did my posts do this month compared with last month?"

## Connect

The plugin adds Vugola's hosted connector, `https://www.vugola.com/api/mcp`. The first time Claude uses it, you sign in to Vugola and approve access. No API key is needed.

You need a Vugola account. Clipping and captioning need an eligible plan and use the account's coins. Changing a finished clip is free.

## What is sent to Vugola

Claude sends Vugola the video links, settings, captions and post times you ask it to use. A file from your computer goes to Vugola's storage through a link that expires. Scheduled posts go to the social accounts you connected on vugola.com. The plugin itself runs no code on your computer.

## If something goes wrong

- **Claude can't reach your account:** reconnect Vugola in Claude's connector settings and sign in again.
- **A job is still running:** clips and captions often take 10 to 30 minutes. Ask Claude to check the job instead of starting it again.
- **You are out of coins or need a plan:** see https://www.vugola.com/dashboard/subscription.
- **A post failed:** ask Claude to show your calendar. It gives the reason for each failed post.
- Anything else: support@vugola.com.

## Links

- Integration guide: https://www.vugola.com/mcp
- Privacy policy: https://www.vugola.com/privacy-policy
- Terms: https://www.vugola.com/terms-of-service
- Support: support@vugola.com

## License

MIT. See LICENSE.
