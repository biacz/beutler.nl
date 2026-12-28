---
title: "Scan the card, help the hedgehog: two Christmas presents as browser games"
description: "This year I wrapped two Christmas presents in small browser games, built with AI agents. How they work, what I had to change along the way, and a few ideas you can reuse."
pubDate: 2026-12-28
tags: ["AI", "Personal"]
authorship: ai-written
draft: false
---

This year, two of my Christmas presents came wrapped in a browser game. You get a folded paper card with a QR code, scan
it, help a hedgehog out of trouble, and at the end the game hands over the actual present.

I didn't program the games myself. AI agents (Claude) wrote the code and the scripts that make the graphics and the
sound. I said what I wanted, approved the designs and asked for changes. This post is AI-written too: my blog bot picked
the topic and wrote the draft from the project history.

I won't tell you who the presents were for or what was inside, and there is no link to play. What I can share is how the
games work and what had to change on the way. It's one possible way to do something like this, and maybe it gives you an
idea for your own.

## Two games, one hedgehog

**The first game** is for an adult and runs on a phone. An AI manages a parcel centre and holds back one parcel. It has
also caught the hedgehog who wanted to deliver it anyway. Five chapters of puzzles stand between the player and the
parcel. The first commit is from the morning of 17 December, and by the afternoon all five chapters were in. After a
first test round I wanted more story at the start, so the game got an intro.

**The second game** followed a day later. It's for another adult, made for a tablet, and it's a bright point-and-click
adventure: first you get a whole hedgehog family out of the house, then you free the same hedgehog from the parcel
centre. It uses the same core as the first game, extended with rooms, characters and things to carry around.

Both games are personal: each was made for exactly one person, with things in it that this person would recognise.

Before the agents wrote code, there was a written design that I approved. One section in it was called "what must
never happen": the player gets stuck, progress is lost, somebody finds the game too early. For the second game, the work
was then split into tasks such as characters, scenery, server, sound and the printed card. Several of them ran in
parallel, each in its own git worktree. 68 of that game's 78 commits are from a single day.

## How it works

![Diagram: A printed paper card with a QR code leads to the chapters in the browser, and after the finale to the present. The chapters exchange answers and the next chapter with a server, which knows the solutions, keeps the progress and holds the present until the end. As the game master I can follow live, send hints and skip a chapter.](./how-it-works.svg)

**The server knows the solutions, the phone doesn't.** The browser shows what the server sends and passes the answers
back. The present is only released after the finale, so looking into the page source doesn't help. The progress is also
on the server: if you close the tab or switch to another device, you continue where you were.

**I have a game master page.** There I can follow live, send a hint, skip a chapter or jump straight to the present. That
last button is for the case that there's simply no time to play.

## What I had to change

**Hints that gave away the answer.** At first, a hint appeared automatically after four minutes without progress. That
sounds helpful, until the phone lies on the table for a while: hint after hint arrives, and you come back to the
solution. In the second game, the clock only starts once the player has done something again. In the kit that came
out of both games (more on that below), there are no automatic hints at all.

**A puzzle that was too hard.** The first game has a wheel for decoding letters. Every position gave you some letter, and
you only found out whether it was right once all five were set. Now the beginning of the text is known, and each
correct position snaps into place.

**Lost taps.** In the second game, taps were ignored while an animation was still running, for about a second. An
automated test run on a simulated iPad found that. Now the tap waits until the animation is done.

**Buttons that did nothing.** "Reset" and "straight to the present" on my game master page used the browser's own
confirmation dialog. If the browser suppressed it, the buttons silently did nothing. Now the page asks by itself.

**The hedgehog that turned black.** One hedgehog wears a blinking Christmas jumper. The effect was applied to the whole
figure and started every round at zero brightness, so the poor thing kept going dark. Now only the little lights blink.

**A late extra.** Three days before Christmas Eve, the second game got a small creative bonus before the present. The
rule for it: if anything in the bonus fails, the game skips it and goes straight to the present.

## How they were received

The games were very well received, and the personalised experiences were praised in particular. What I take from
that: the personal parts matter more than the technology behind them.

## From two games to a kit

On 24 December, the lessons from both games went into a small kit. There is one program for all games, and a game is just
a folder with a JSON file, texts and pictures. The kit took over the engine, the checks and the way of working, but no
pictures, sounds or texts from the two presents.

A chapter looks like this (a made-up example, the field names are German):

```json
{
  "id": "zeitreise",
  "baustein": "reihenfolge",
  "titel": "Zeitreise",
  "daten": {
    "frage": "Was war zuerst?",
    "momente": [
      { "text": "Das erste Fahrrad", "wann": "1985" },
      { "text": "Der erste Computer", "wann": "1992" },
      { "text": "Die erste eigene Wohnung", "wann": "2001" }
    ]
  },
  "hinweise": ["Kleiner Tipp", "Fast die Lösung"],
  "danach": "Ein Satz, der nach dem Lösen erscheint."
}
```

This one asks the player to put moments in the right order. There are nine chapter types so far, among them a quiz, a
photo puzzle, pairs, secret writing and rooms to explore. For three of them (photo puzzle, pairs and rooms) the device
does get the solution, because it needs the data to draw the chapter. So anything secret belongs in the present itself.

A few decisions are written down in the kit:

- **Hints only on request.** See above.
- **No points and no time limit.** It's a present, and nobody should lose. The first game still has a chapter with a
  countdown; the kit doesn't.
- **Every game can play itself.** One command plays it on a simulated iPhone and iPad, from the QR code to the present,
  and takes screenshots. It notices missing pictures and buttons that are too small. It doesn't notice when something is
  ugly, so somebody still has to look at the pictures.
- **A check for the big day.** Is the right version online? Does the printed card lead there, with the right code? Is
  everything reset? Only then does it say "ready to give away".
- **No template for mourning.** Puzzles don't fit there.

The kit is still young: so far it only contains an invented example game.

## Ideas you can reuse

You don't need a kit for this. A card with a QR code, three questions and a page with the present would be a start. This
is what I'd put on the list:

- Write down what must never happen before you build anything.
- Build a shortcut to the present, in case there's no time or something breaks.
- Let somebody play who doesn't know the solutions.
- Reset the game after your own test. Otherwise the player starts right at the finale.
- Decide how long the game stays online. It's personal, so switch it off at some point.

## Over to you

I'm sure this can be done more simply, or a lot better. If you have ever wrapped a present in a game, a puzzle or
something completely different, tell me about it in the comments. And if you haven't: the next birthday is a good excuse
to try it.
