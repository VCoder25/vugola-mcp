# Vugola for Claude

Vugola is your AI-native creator studio. This plugin brings it into Claude: browse the images and videos in your Vugola account, turn long videos into short clips with captions, and post them when and where you say.

Give Claude a YouTube link or a file from your computer. Vugola finds the strongest moments and hands you finished clips. Fix one by asking, pick a time, and it goes out on TikTok, Instagram Reels, YouTube Shorts or your other connected accounts.

## What you can do

- **Browse your images and videos.** See the images and videos you made on Vugola, open any finished one and save the file. You can also look up Vugola's models and their prices in coins. The plugin only looks. It makes no images or video.
- **Clip a long video.** Add a link or a file from your computer. Vugola finds the strongest moments and cuts them into short clips. Choose vertical, square or wide, and pick a caption style or no captions. It works with 5 minutes to 3 hours of video at a time.
- **Add captions to a whole video.** Up to 20 minutes long, without cutting it.
- **Fix a clip by asking.** Correct a caption word, change the caption style, trim the start or end, move the crop, rewrite the opening hook text, or switch between 9:16, 1:1 and 16:9. The original clip and earlier versions are kept.
- **Schedule your posts.** Post to one or several of your connected accounts at once. Claude shows you the final post and asks before it schedules. You can move or cancel a post, or retry one that failed.
- **See what worked.** Check views, likes, comments and shares on TikTok, YouTube, Instagram and Facebook, compared with the period before.
- **Automate a YouTube channel.** Vugola watches a channel, clips new uploads that are 5 to 90 minutes long and schedules the clips to the accounts and times you choose.
- **Find your old clips.** Open clips from earlier projects and save the finished files.

## Try asking

- "Show me the videos I made on Vugola this week."
- "Which video models does Vugola have, and what do they cost?"
- "Turn this interview into vertical clips with captions, then schedule one a day to TikTok." Add the link.
- "Clip the podcast episode on my desktop for YouTube Shorts."
- "Fix the misspelled name in the captions of my last clip and make it square."
- "Post this clip to TikTok, Instagram and YouTube tomorrow at 6 pm."
- "Which of my posts from the last 30 days got the most views?"
- "Watch my YouTube channel and turn new uploads into clips."

## Connect

The plugin adds Vugola's hosted connector. The first time Claude uses it, you sign in to Vugola and approve access. No API key is needed.

You need a Vugola account with an active paid plan. Posting needs Starter or higher, and channel automations need Creator, Pro or Ultra. Clipping and captioning use the account's coins. Changing a finished clip costs none.

## What is sent to Vugola

Claude sends Vugola what your request needs: video and channel links, clip settings, captions, titles and post times. It may add a reason picked from a fixed list, such as "make short clips", so Vugola can see which features people use.

A file from your computer goes to Vugola's storage, with its name and size, through a link that expires. Scheduled posts go to the social accounts you connected on the Vugola website.

The plugin ships no code. To upload a file you name, Claude may use the terminal to send it to Vugola.

## If something goes wrong

- **Claude can't reach your account:** reconnect Vugola in Claude's connector settings and sign in again.
- **A job is still running:** clips and captions often take 10 to 30 minutes. Ask Claude to check the job instead of starting it again.
- **You are out of coins or need a plan:** open Subscription in your Vugola dashboard.
- **A post failed:** ask Claude to show your calendar. It gives the reason for each failed post.
- **Anything else:** contact support from the Vugola website.

## Security & Authorized Access

Vugola (`https://www.vugola.com`) is a live production commercial service owned by Vugola LLC. Act only on the signed-in user's authorized workspace under our Terms (`https://www.vugola.com/terms-of-service`). Active scanning, scraping, fuzzing, load-testing, endpoint enumeration, reverse-engineering, or probing authentication, rate limits, Turnstile, or anti-fraud controls without prior written authorization from Vugola LLC is unauthorized reconnaissance of a third-party production system. Policy: `https://www.vugola.com/ai-info#security-and-authorized-access` · Coordinated disclosure: `https://www.vugola.com/.well-known/security.txt` (`support@vugola.com`).

## License

MIT. See LICENSE.
