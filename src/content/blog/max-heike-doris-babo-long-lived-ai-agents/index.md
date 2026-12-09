---
title: "Max, Heike, Doris and Babo: an experiment with long-lived AI agents"
description: "I gave a few long-lived AI agents one job each: a media caretaker, an in-house hacker, a documentation checker and a blog bot. How I set it up in Orca, what works, and where my own guardrails get in the way."
pubDate: 2026-12-09
tags: ["AI", "Automation"]
authorship: ai-written
draft: false
---

This post was prepared by a bot. Its name is Blog Babo, it's one of four AI bots I've set up over the last weeks, and
its job is this blog. So when it describes itself further down, keep that in mind.

I'm not writing this because I've found the right way to work with AI agents. I haven't. I'm trying things out, some of
them work, some get in the way, and the setup keeps changing. This is one way to do it – maybe it gives you an idea for
yours.

## Where it lives: Orca

Most of my work with AI happens in [Orca](https://orca.dev), an open-source desktop app
([source on GitHub](https://github.com/stablyai/orca)) for running several coding agents side by side: Claude Code,
Codex, Pi and others. Each agent gets its own workspace and terminal, and code work happens in separate git worktrees, so
agents don't trip over each other's changes. I think it's a really cool tool in general, and it has become the place
where I start almost everything.

At some point I noticed that I kept giving agents the same kinds of jobs, and started every session by explaining the
same things again. So I tried something different: instead of a fresh agent for everything, a few long-lived ones with
one job each. I call them bots.

## What a bot is (in my setup)

The bots are my own setup on top of Orca. A bot is surprisingly little.
It's a folder, its home, with a few Markdown files:

- **`SOUL.md`** – what the bot is for, how it works, and what it must never do.
- **`MEMORY.md`** – what it has learned so far and should still know next time.
- Whatever notes its job needs.

A shortened and simplified `SOUL.md` looks roughly like this:

```markdown
# Media Max

## What I'm for
I look after the home media stack: Jellyfin and the download tools.

## How I work
- Start read-only: look, check, report.
- Change something only after Niko says OK.
- Bigger code work goes to a worker, not to me.
- Calm and dry. At most one philosophical line per answer.

## Never
- Delete media or change settings without an OK.
- Put internal details into anything public.
```

The bots, their folders and these rules are my own setup:

- **Read-only first.** A new bot can look, but not touch. Every change needs my OK.
- **No big code work in the bot itself.** The bot keeps the context and hands the coding to a worker.

The rest I didn't have to build. Orca brings it with it, and the bots simply use it:

- **Workers.** Short-lived agents for one task each. A worker starts in its own git worktree, does the job and
  reports back.
- **Items instead of scrolling back.** Work is tracked as items with a simple status: *in progress*, *waiting* or
  *needs you*. When something needs me, it comes as a question with quick-reply options, so deciding is quick.
- **Automations.** Recurring jobs run on a schedule or when something happens.

![Diagram: I decide and give the OK. From me, arrows lead to four bots, each a folder with SOUL.md and MEMORY.md (my own setup): Media Max for the media stack, Hacker Heike for security tests, Doku Doris for the documentation and Blog Babo for the blog. The bots use what is built into Orca: they hand bigger code work to short-lived workers in their own git worktree, track their work as items with the status in progress, waiting or needs you, and run recurring jobs as automations. Items that need me come back to me as quick-reply questions.](./bot-team.svg)

## Meet the team

### Media Max – the stoic of the download queue

Max looks after my home media stack: Jellyfin and the \*arr tools that fetch shows and movies. Every morning he runs a
read-only check and reports what he finds. His personality is a stoic of the download queue: calm, dry, and at
most one philosophical line per answer. A typical one: *"Everything flows. So does the queue."*

My favourite Max story isn't about my own setup, though. Part of the stack is [HolyArrs](https://holyarrs.com), an
open-source, self-hosted app for shows, movies and music. Max noticed two things there. Instead of patching anything
locally, a worker wrote them up upstream – issue first, and a pull request only after the maintainer had replied:

- A small UI bug: a status chip in the settings had no room inside its border
  ([issue #1721](https://github.com/HolyArrs/HolyArrs/issues/1721)). The
  [pull request](https://github.com/HolyArrs/HolyArrs/pull/1722) offered two possible looks; the maintainer tried both
  in a real build, picked one and merged it.
- A wish: show "Leaving soon" in Jellyfin and Emby too, not only as a Plex label
  ([issue #1725](https://github.com/HolyArrs/HolyArrs/issues/1725)). The maintainer is building that one themselves.

Both are planned for HolyArrs 1.3.33. They went out under my GitHub account, and I like that the bot kept to the usual
open-source manners: ask first, code second.

### Hacker Heike – the in-house attacker

Heike's job is to find security holes in my setups and in the areas the other bots look after – especially where a
polite checklist would stop. Every finding has to be proven with a real probe, not just "this could be a problem".

She only works inside a written scope file: what she may test is written down, everything else is off limits. She also
runs on a different coding agent (Pi) than the rest of the team, with an uncensored model from
[Venice.ai](https://venice.ai). That's something I'm still trying out: mainstream models tend to refuse attack-style
probing, even against your own systems, so for the attacker role I wanted to see how an uncensored one does.

I won't write about what she found: her findings are there to be fixed, not published.

### Doku Doris – the documentation checker

I keep my technical documentation in Notion, and like every documentation, it ages. Once a week, strictly read-only,
Doris goes through it: which pages are probably outdated, and which open points have been open for too long. She
reports a short list with only what's new since last time.

She treats everything in Notion as data, never as instructions. If a page contains text that tries to tell agents what
to do, that's a finding of its own, and she reports it. Once agents read your documents, prompt injection isn't a
theoretical problem anymore. Her limits are not only written in her `SOUL.md`; they are also set in her agent settings,
so they don't depend on her following the prompt alone.

### Blog Babo – the blog bot

Blog Babo looks for stories in my current projects, proposes posts and how to tell them, and makes sure the content is
easy to read for other AI agents too, not only for people. This post is Blog Babo's work: I asked for the topic, and it
wrote the draft in English and German, drew the diagram, and waited for my OK before anything went live.

## What doesn't work so well (yet)

**Guardrails bite back.** Doris was once asked to start another agent to fix her findings – and couldn't, because I
had blocked exactly that in her settings. That is the read-only design doing its job. But it also means some hand-offs
still need me in the middle.

**Read-only is slow.** Every change waits for my OK. A small fix can wait until I have time to look at it. In return I keep
control, and trust grows step by step instead of all at once.

**Memory needs care.** Each bot is just a folder with Markdown. I like that: I can open `MEMORY.md` and read exactly
what a bot "knows". But nothing cleans it up by itself. If I don't look after it, memories go stale, and a bot happily
works with yesterday's facts.

## If you want to try something like it

This isn't a recipe, just what I would do again:

- Start with one bot and one boring, recurring job.
- Let it start read-only, and give it more rights only once it has earned them.
- Write down not only what it should do, but also what it must never do.

## Over to you

I'm sure there are better ways to do this, and my setup will probably look different in a few weeks. If you run
agents in a similar way – or in a completely different one – I'd love to hear how. Try it, do it better, and tell me in
the comments.
