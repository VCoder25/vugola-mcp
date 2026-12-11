---
name: vugola
description: Clip long videos, add captions, check credits, schedule posts, and manage channel automations with the user's Vugola account.
---

# Vugola

Use the Vugola MCP tools for the signed-in user's own account. This is the public product, not an admin console.

## Auth

The connector uses OAuth. The user signs in at Vugola and clicks Allow. No API key is needed.

Connecting is free. Clipping and captioning need an eligible Vugola plan and spend that user's credits. Channel automations need a workspace owner on an eligible plan. Each tool's description states its current requirements.

If a tool says the user needs a plan, send them to https://www.vugolaai.com/dashboard/subscription.

If a tool says they are out of credits, send them to https://www.vugolaai.com/pricing.

## What the tools do

- Clips and captions: turn a public video link into short captioned clips, burn captions onto a video without clipping it, check a job's progress, and get fresh download links for finished clips.
- Account: show the connected workspace's plan and remaining credits.
- Scheduled posts: schedule one post to a connected social account, list scheduled posts, and cancel one that is still scheduled.
- Channel automations: watch a YouTube channel, clip new uploads, and schedule the clips to connected accounts. List, inspect, update, pause, resume, or delete an automation.

Use the platforms, caption styles, aspect ratios, and limits that each tool's own description and input options list. They are the current source of truth.

## Rules

- Act only on the signed-in user's Vugola workspace.
- Never ask the user for an API key.
- Never invent job IDs. Use the id the clipping or captioning tool returned.
- Use only video sources the user owns or is authorized to process.
- Clipping and captioning jobs often take 10 to 30 minutes. Check progress instead of starting a duplicate job.
- If a tool error names a reason (credits, plan, bad link, missing job), relay that reason. Do not hide it behind a generic failure.
- Before scheduling a post, show the final preview and confirm the platform, final caption and title, selected media, and exact date, time, and timezone with the user.
- Before creating or changing an automation, list the available destinations and resolve the channel. Confirm the exact channel, accounts, output settings, posting times, and timezone with the user.
- Confirm the exact scheduled post or automation immediately before canceling or deleting it.
