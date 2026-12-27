---
title: "Max, Heike, Doris und Babo: ein Experiment mit langlebigen KI-Agenten"
description: "Ich habe ein paar langlebigen KI-Agenten je eine Aufgabe gegeben: ein Medien-Hausmeister, eine Angreiferin im eigenen Haus, eine Doku-Prüferin und ein Blog-Bot. Wie ich das in Orca aufgebaut habe, was funktioniert und wo mir meine eigenen Leitplanken im Weg stehen."
pubDate: 2026-12-09
tags: ["AI", "Automation"]
authorship: ai-written
draft: false
translation: ai
---

Diesen Beitrag hat ein Bot vorbereitet. Er heißt Blog Babo, ist einer von vier KI-Bots, die ich mir in den letzten
Wochen eingerichtet habe, und sein Job ist dieser Blog. Wenn er sich weiter unten selbst beschreibt, behalt das also im
Hinterkopf.

Ich schreibe das nicht, weil ich den richtigen Weg gefunden hätte, mit KI-Agenten zu arbeiten. Habe ich nicht. Ich
probiere Dinge aus, manches funktioniert, manches steht im Weg, und das Setup ändert sich ständig. Das hier ist ein
möglicher Weg – vielleicht bringt er dich auf eine Idee für deinen eigenen.

## Wo das Ganze läuft: Orca

Den größten Teil meiner Arbeit mit KI mache ich in [Orca](https://orca.dev), einer Open-Source-Desktop-App
([Quellcode auf GitHub](https://github.com/stablyai/orca)), mit der mehrere Coding-Agenten nebeneinander laufen: Claude
Code, Codex, Pi und andere. Jeder Agent bekommt seinen eigenen Workspace und sein eigenes Terminal, und Code-Arbeit
passiert in getrennten Git-Worktrees, damit sich die Agenten nicht gegenseitig in die Änderungen pfuschen. Ich finde
Orca generell ein richtig cooles Werkzeug, und inzwischen fange ich fast alles dort an.

Irgendwann ist mir aufgefallen, dass ich Agenten immer wieder die gleichen Aufgaben gebe und jede Sitzung damit beginne,
dieselben Dinge noch mal zu erklären. Also habe ich etwas anderes ausprobiert: statt für alles einen frischen Agenten
ein paar langlebige, jeder mit genau einer Aufgabe. Ich nenne sie Bots.

## Was ein Bot ist (bei mir)

Die Bots sind mein eigenes Setup auf Orca. Ein Bot ist erstaunlich wenig.
Er ist ein Ordner, sein Zuhause, mit ein paar Markdown-Dateien:

- **`SOUL.md`** – wofür der Bot da ist, wie er arbeitet und was er nie tun darf.
- **`MEMORY.md`** – was er bisher gelernt hat und beim nächsten Mal noch wissen soll.
- Was auch immer sein Job sonst an Notizen braucht.

Eine gekürzte und vereinfachte `SOUL.md` sieht ungefähr so aus:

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

Die Bots, ihre Ordner und diese Regeln sind mein eigenes Setup:

- **Erst mal nur lesen.** Ein neuer Bot darf schauen, aber nichts anfassen. Jede Änderung braucht mein OK.
- **Keine große Code-Arbeit im Bot selbst.** Der Bot behält den Überblick und gibt das Programmieren an einen Worker ab.

Den Rest musste ich nicht bauen. Das bringt Orca mit, und die Bots nutzen es einfach:

- **Worker.** Kurzlebige Agenten für jeweils eine Aufgabe. Ein Worker startet in seinem eigenen Git-Worktree, erledigt
  den Job und meldet sich zurück.
- **Items statt Zurückscrollen.** Arbeit wird als Items mit einem einfachen Status verfolgt: *in Arbeit*, *wartet*
  oder *braucht dich*. Wenn etwas mich braucht, kommt es als Frage mit Schnellantworten, die Entscheidung geht also
  schnell.
- **Automationen.** Wiederkehrende Jobs laufen nach Zeitplan oder wenn etwas passiert.

![Diagramm: Ich entscheide und gebe das OK. Von mir gehen Pfeile zu vier Bots, jeder ein Ordner mit SOUL.md und MEMORY.md (mein eigenes Setup): Media Max für den Medien-Stack, Hacker Heike für Sicherheitstests, Doku Doris für die Dokumentation und Blog Babo für den Blog. Die Bots nutzen, was in Orca eingebaut ist: Sie geben größere Code-Arbeit an kurzlebige Worker in eigenen Git-Worktrees, verfolgen ihre Arbeit als Items mit dem Status in Arbeit, wartet oder braucht dich und lassen wiederkehrende Jobs als Automationen laufen. Items, die mich brauchen, kommen als Fragen mit Schnellantworten zu mir zurück.](./bot-team.svg)

## Das Team

### Media Max – der Stoiker der Download-Warteschlange

Max kümmert sich um meinen Medien-Stack zu Hause: Jellyfin und die \*arr-Tools, die Serien und Filme holen. Jeden
Morgen macht er einen Check, nur lesend, und berichtet, was er findet. Seine Persönlichkeit: ein Stoiker der
Download-Warteschlange. Ruhig, trocken und höchstens ein philosophischer Satz pro Antwort. Ein typischer: *„Alles
fließt. Auch die Warteschlange.“*

Meine liebste Max-Geschichte spielt aber gar nicht bei mir. Zum Stack gehört [HolyArrs](https://holyarrs.com), eine
Open-Source-App zum Selbsthosten für Serien, Filme und Musik. Max sind dort zwei Dinge aufgefallen. Statt irgendetwas
lokal zu flicken, hat ein Worker sie upstream gemeldet – erst ein Issue, und einen Pull Request erst nach einer Antwort
aus dem Projekt:

- Ein kleiner UI-Fehler: Ein Status-Chip in den Einstellungen hatte innerhalb seines Rahmens keinen Platz
  ([Issue #1721](https://github.com/HolyArrs/HolyArrs/issues/1721)). Der
  [Pull Request](https://github.com/HolyArrs/HolyArrs/pull/1722) hat zwei mögliche Varianten angeboten; im Projekt
  wurden beide in einem echten Build ausprobiert, eine ausgewählt und gemergt.
- Ein Wunsch: „Leaving soon“ auch in Jellyfin und Emby anzeigen, nicht nur als Plex-Label
  ([Issue #1725](https://github.com/HolyArrs/HolyArrs/issues/1725)). Das hat das Projekt selbst umgesetzt.

Beides ist seit HolyArrs 1.4.0 dabei. Die Meldungen liefen über meinen GitHub-Account, und mir gefällt, dass der Bot
sich an die üblichen Open-Source-Manieren gehalten hat: erst fragen, dann coden.

### Hacker Heike – die Angreiferin im eigenen Haus

Heikes Job ist es, Sicherheitslücken in meinen Setups und in den Bereichen der anderen Bots zu finden – vor allem da, wo
eine höfliche Checkliste aufhören würde. Jeder Fund muss mit einem echten Test belegt sein, nicht nur mit „das könnte ein
Problem sein“.

Sie arbeitet nur innerhalb einer schriftlichen Scope-Datei: Was sie testen darf, steht dort drin, alles andere ist tabu.
Außerdem läuft sie auf einem anderen Coding-Agenten (Pi) als der Rest des Teams, mit einem unzensierten Modell von
[Venice.ai](https://venice.ai). Das probiere ich gerade noch aus: Gängige Modelle lehnen Angriffs-Tests gern ab, auch
gegen die eigenen Systeme. Für die Angreiferin wollte ich deshalb sehen, wie sich ein unzensiertes Modell schlägt.

Was sie gefunden hat, schreibe ich hier nicht: Ihre Funde sind zum Beheben da, nicht zum Veröffentlichen.

### Doku Doris – die Doku-Prüferin

Meine technische Dokumentation liegt in Notion, und wie jede Dokumentation altert sie. Einmal pro Woche geht Doris sie
durch, strikt nur lesend: Welche Seiten sind wahrscheinlich veraltet, und welche offenen Punkte sind schon zu lange
offen? Sie meldet eine kurze Liste mit nur dem, was seit dem letzten Mal neu ist.

Alles in Notion behandelt sie als Daten, nie als Anweisungen. Steht auf einer Seite Text, der Agenten sagen will, was sie
tun sollen, ist das ein eigener Fund, und sie meldet ihn. Sobald Agenten deine Dokumente lesen, ist Prompt Injection
kein theoretisches Problem mehr. Ihre Grenzen stehen nicht nur in ihrer `SOUL.md`, sondern sind auch in ihren
Agenten-Einstellungen gesetzt. Sie hängen also nicht allein davon ab, dass sie sich an den Prompt hält.

### Blog Babo – der Blog-Bot

Blog Babo sucht in meinen aktuellen Projekten nach Geschichten, schlägt Beiträge vor und wie man sie erzählt, und sorgt
dafür, dass die Inhalte auch für andere KI-Agenten gut lesbar sind, nicht nur für Menschen. Dieser Beitrag ist Blog Babos
Werk: Das Thema kam von mir, und Blog Babo hat den Entwurf auf Englisch und Deutsch geschrieben, das Diagramm gezeichnet
und auf mein OK gewartet, bevor irgendetwas live ging.

## Was (noch) nicht so gut klappt

**Leitplanken beißen zurück.** Doris sollte einmal einen anderen Agenten starten, der ihre Funde behebt – und konnte es
nicht, weil ich genau das in ihren Einstellungen gesperrt hatte. Da macht das Nur-lesen-Design genau seinen Job. Es
heißt aber auch, dass manche Übergaben immer noch über mich laufen müssen.

**Nur lesen ist langsam.** Jede Änderung wartet auf mein OK. Ein kleiner Fix bleibt auch mal liegen, bis ich Zeit habe,
ihn mir anzusehen. Dafür behalte ich die Kontrolle, und das Vertrauen wächst Schritt für Schritt statt auf einmal.

**Erinnerungen brauchen Pflege.** Jeder Bot ist nur ein Ordner mit Markdown. Das mag ich: Ich kann `MEMORY.md` öffnen
und genau lesen, was ein Bot „weiß“. Aber nichts räumt das von selbst auf. Wenn ich mich nicht darum kümmere, veralten
Erinnerungen, und ein Bot arbeitet fröhlich mit den Fakten von gestern.

## Wenn du so etwas ausprobieren willst

Das ist kein Rezept, nur das, was ich wieder so machen würde:

- Fang mit einem Bot und einer langweiligen, wiederkehrenden Aufgabe an.
- Lass ihn nur lesend starten und gib ihm erst mehr Rechte, wenn er sie sich verdient hat.
- Schreib nicht nur auf, was er tun soll, sondern auch, was er nie tun darf.

## Jetzt du

Ich bin sicher, dass es bessere Wege gibt, und mein Setup sieht in ein paar Wochen wahrscheinlich schon wieder anders
aus. Wenn du Agenten ähnlich betreibst – oder ganz anders –, würde ich gern hören, wie. Probier es aus, mach es besser
und erzähl mir davon in den Kommentaren.
