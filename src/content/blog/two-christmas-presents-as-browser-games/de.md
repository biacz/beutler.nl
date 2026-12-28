---
title: "Karte scannen, Igel helfen: zwei Weihnachtsgeschenke als Browserspiel"
description: "Dieses Jahr habe ich zwei Weihnachtsgeschenke in kleine Browserspiele verpackt, gebaut mit KI-Agenten. Wie sie funktionieren, was ich unterwegs ändern musste und ein paar Ideen zum Nachmachen."
pubDate: 2026-12-28
tags: ["AI", "Personal"]
authorship: ai-written
draft: false
translation: ai
---

Dieses Jahr waren zwei meiner Weihnachtsgeschenke in ein Browserspiel verpackt. Du bekommst eine gefaltete Karte aus
Papier mit einem QR-Code, scannst ihn, hilfst einem Igel aus der Klemme, und am Ende überreicht dir das Spiel das
eigentliche Geschenk.

Programmiert habe ich die Spiele nicht selbst. KI-Agenten (Claude) haben den Code geschrieben und auch die Skripte, aus
denen Grafik und Ton entstehen. Ich habe gesagt, was ich will, die Entwürfe freigegeben und Änderungen verlangt. Auch
dieser Beitrag ist von KI geschrieben: Mein Blog-Bot hat das Thema ausgesucht und den Entwurf aus der Projekthistorie
geschrieben.

Für wen die Geschenke waren und was drin war, verrate ich nicht, und einen Link zum Spielen gibt es auch nicht. Zeigen
kann ich dir, wie die Spiele funktionieren und was sich unterwegs ändern musste. Es ist ein möglicher Weg, so etwas zu
machen, und vielleicht bringt er dich auf eine eigene Idee.

## Zwei Spiele, ein Igel

**Das erste Spiel** ist für eine erwachsene Person und läuft auf dem Handy. Eine KI leitet ein Paketzentrum und hält ein Paket
zurück. Den Igel, der es trotzdem zustellen wollte, hat sie gleich mit eingefangen. Zwischen dir und dem Paket liegen
fünf Kapitel mit Rätseln. Der erste Commit stammt vom Vormittag des 17. Dezember, am Nachmittag waren alle fünf Kapitel
drin. Nach einer ersten Proberunde wollte ich am Anfang mehr Geschichte, also bekam das Spiel einen Vorspann.

**Das zweite Spiel** kam einen Tag später dazu. Auch dieses ist für jemand Erwachsenen, aber für ein Tablet
gemacht, und es ist ein helles Point-and-Click-Abenteuer: Erst bringst du eine ganze Igelfamilie aus dem Haus, dann befreist du denselben
Igel aus dem Paketzentrum. Es nutzt denselben Kern wie das erste Spiel, erweitert um Räume, Figuren und Dinge zum
Mitnehmen.

Beide Spiele sind persönlich: Jedes ist für genau einen Menschen gemacht, mit Dingen darin, die dieser Mensch
wiedererkennt.

Bevor die Agenten Code geschrieben haben, gab es einen schriftlichen Entwurf, den ich freigegeben habe. Ein
Abschnitt darin hieß „Was auf keinen Fall passieren darf“: Jemand hängt fest, der Spielstand geht verloren, das Spiel
wird zu früh entdeckt. Beim zweiten Spiel wurde die Arbeit dann in Aufgaben zerlegt, zum Beispiel Figuren, Kulissen,
Server, Ton und die gedruckte Karte. Mehrere davon liefen parallel, jede in ihrem eigenen Git-Worktree. 68 der 78 Commits
dieses Spiels stammen von einem einzigen Tag.

## So funktioniert es

![Diagramm: Eine gedruckte Karte mit QR-Code führt zu den Kapiteln im Browser und nach dem Finale zum Geschenk. Die Kapitel tauschen Antworten und das nächste Kapitel mit einem Server aus, der die Lösungen kennt, den Spielstand behält und das Geschenk bis zum Schluss zurückhält. Als Spielleitung kann ich live mitlesen, Hinweise schicken und ein Kapitel überspringen.](./how-it-works.svg)

**Der Server kennt die Lösungen, das Handy nicht.** Der Browser zeigt, was der Server schickt, und gibt die Antworten
zurück. Das Geschenk gibt es erst nach dem Finale, ein Blick in den Quelltext der Seite hilft also nicht. Auch der
Spielstand liegt auf dem Server: Wenn du den Tab schließt oder das Gerät wechselst, geht es an derselben Stelle weiter.

**Ich habe eine Seite für die Spielleitung.** Dort kann ich live mitlesen, einen Hinweis schicken, ein Kapitel
überspringen oder direkt zum Geschenk springen. Dieser letzte Knopf ist für den Fall, dass einfach keine Zeit zum Spielen
ist.

## Was ich ändern musste

**Hinweise, die die Lösung verraten.** Am Anfang kam nach vier Minuten ohne Fortschritt von selbst ein Hinweis. Das klingt
hilfreich, bis das Handy eine Weile auf dem Tisch liegt: Dann kommt ein Hinweis nach dem anderen, und wenn du
zurückkommst, steht die Lösung da. Im zweiten Spiel läuft die Uhr erst los, wenn wieder jemand etwas getan hat. Im
Baukasten, der aus beiden Spielen entstanden ist (dazu unten mehr), gibt es gar keine automatischen Hinweise mehr.

**Ein Rätsel, das zu schwer war.** Im ersten Spiel gibt es ein Rad, mit dem man Buchstaben entschlüsselt. Jede Stellung
ergab irgendeinen Buchstaben, und ob er stimmt, erfuhr man erst, wenn alle fünf eingestellt waren. Jetzt ist der Anfang
des Textes bekannt, und jede richtige Stellung rastet ein.

**Verlorene Tipper.** Im zweiten Spiel wurde jedes Antippen ignoriert, solange noch eine Animation lief, gut eine Sekunde
lang. Gefunden hat das ein automatischer Testlauf auf einem simulierten iPad. Jetzt wartet das Antippen, bis die Animation
fertig ist.

**Knöpfe, die nichts taten.** „Zurücksetzen“ und „Direkt zum Geschenk“ auf meiner Spielleitungs-Seite nutzten den
Bestätigungsdialog des Browsers. Hat der Browser ihn unterdrückt, passierte wortlos nichts. Jetzt fragt die Seite selbst
nach.

**Der Igel, der schwarz wurde.** Ein Igel trägt einen blinkenden Weihnachtspulli. Der Effekt lag auf der ganzen Figur und
begann jede Runde bei Helligkeit null, also wurde der arme Kerl ständig dunkel. Jetzt blinken nur noch die Lämpchen.

**Ein spätes Extra.** Drei Tage vor Heiligabend bekam das zweite Spiel noch eine kleine kreative Zugabe vor dem Geschenk.
Die Regel dafür: Geht in der Zugabe irgendetwas schief, überspringt das Spiel sie und zeigt direkt das Geschenk.

## Wie sie ankamen

Die Spiele kamen sehr gut an, und besonders die personalisierten Erfahrungen wurden gelobt. Was ich daraus mitnehme: Das
Persönliche zählt mehr als die Technik dahinter.

## Aus zwei Spielen wird ein Baukasten

Am 24. Dezember sind die Erfahrungen aus beiden Spielen in einen kleinen Baukasten geflossen. Es gibt ein Programm für alle
Spiele, und ein Spiel ist nur noch ein Ordner mit einer JSON-Datei, Texten und Bildern. Übernommen wurden der Motor, die
Prüfungen und die Arbeitsweise, aber keine Bilder, Klänge oder Texte aus den beiden Geschenken.

Ein Kapitel sieht so aus (ein erfundenes Beispiel):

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

Hier muss man Momente in die richtige Reihenfolge bringen. Bisher gibt es neun Kapitelarten, darunter ein Quiz, ein
Fotopuzzle, Paare, eine Geheimschrift und Räume zum Erkunden. Bei dreien davon (Fotopuzzle, Paare und Räume) bekommt das
Gerät die Lösung doch, weil es die Daten zum Anzeigen braucht. Geheimes gehört deshalb nur ins Geschenk selbst.

Ein paar Entscheidungen stehen fest im Baukasten:

- **Hinweise nur auf Wunsch.** Siehe oben.
- **Keine Punkte und keine Zeitwertung.** Es ist ein Geschenk, und niemand soll verlieren. Im ersten Spiel gibt es noch ein
  Kapitel mit Countdown, im Baukasten nicht mehr.
- **Jedes Spiel kann sich selbst durchspielen.** Ein Befehl spielt es auf einem simulierten iPhone und iPad, vom QR-Code
  bis zum Geschenk, und macht Screenshots. Er merkt, wenn Bilder fehlen oder Knöpfe zu klein sind. Ob etwas hässlich ist,
  merkt er nicht, die Bilder muss sich also trotzdem jemand ansehen.
- **Ein Check für den großen Tag.** Ist die richtige Fassung online? Führt die gedruckte Karte dorthin, mit dem richtigen
  Code? Steht alles auf Anfang? Erst dann sagt er „Bereit zum Verschenken.“
- **Keine Vorlage für Traueranlässe.** Rätsel passen dort nicht.

Der Baukasten ist noch jung: Bisher steckt nur ein erfundenes Beispielspiel darin.

## Ideen zum Nachmachen

Einen Baukasten brauchst du dafür nicht. Eine Karte mit QR-Code, drei Fragen und eine Seite mit dem Geschenk wären schon
ein Anfang. Das würde ich auf die Liste setzen:

- Schreib auf, was auf keinen Fall passieren darf, bevor du etwas baust.
- Bau eine Abkürzung zum Geschenk ein, falls die Zeit fehlt oder etwas klemmt.
- Lass jemanden spielen, der die Lösungen nicht kennt.
- Setz das Spiel nach deinem eigenen Test zurück. Sonst geht es für die beschenkte Person direkt im Finale los.
- Überleg dir, wie lange das Spiel online bleibt. Es ist persönlich, also schalte es irgendwann ab.

## Jetzt du

Ich bin sicher, dass das auch einfacher geht oder viel besser. Wenn du schon mal ein Geschenk in ein Spiel, ein Rätsel oder
etwas ganz anderes verpackt hast, erzähl mir davon in den Kommentaren. Und wenn nicht: Der nächste Geburtstag ist ein guter
Anlass, es auszuprobieren.
