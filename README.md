# Reid Scoggin’s homepage

Run `npm ci` and `npm run dev`, then open `/blog/` on the local site.

## Writing a post

Copy [the example draft](src/posts/example.md) to a new file such as
`src/posts/first-post.md`. The filename becomes `/blog/first-post/`.
Use a short filename with words separated by hyphens.

```md
---
title: "First post"
date: 2026-12-23
description: "An optional summary for the blog index."
draft: true
---

Start writing here. The page already includes the title and date.
```

The blog lists posts newest first. Use `YYYY-MM-DD` for the date. Drafts
appear in the dev server and stay out of the built site. Remove `draft: true`
to publish. The date controls ordering only.

## Embedding media

Paste a public URL on its own line with a blank line before and after it.
Use a tweet URL from X or Twitter, a full SoundCloud track or playlist URL,
or a YouTube video link (including Shorts and youtu.be).

```md
https://x.com/jack/status/20

https://soundcloud.com/forss/flickermood

https://youtu.be/M7lc1UVf-VE
```

Use a labeled link like `[watch the video](https://youtu.be/M7lc1UVf-VE)` to keep a link as text.

## Publishing

Run `npm run build` and `npm run preview` to check the static site.
Pushing to `gh-pages` builds and deploys it through GitHub Actions.
