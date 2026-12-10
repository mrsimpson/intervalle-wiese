---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: interactive
phase: commit
prePushFailures: 0
failedChecks: { checks-pass: 9 }
---

# Plan: lernapp, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-10. Explore, Plan, Code, Commit.*

## Goal

Lernende der Klasse 7/8 hören zwei Töne und wählen das passende Intervall; richtige Antworten geben Punkte und schalten Level frei. Sie lernen, Intervalle nach Gehör zu erkennen und zu singen, mit möglichst wenig Theorie.

## Key decisions

- Archetyp: `interactive`. Lernende hören Töne und handeln in einem Spiel mit Punkten und Leveln; ein Trainer ist nie `explainer`. `quiz` kann kein Audio, `explainer` passt nicht zu einem Spiel mit Punkten und wenig Theorie.
- Singlevel: eigenes Level, Mikrofon nur im Browser, keine Daten speichern; Machbarkeit bei der Musterseite prüfen.

## Notes

Auftrag (vom Ersteller bestätigt: "passt"): Fach Musik, Strang musik/tonhoehe-harmonik, Klasse 7/8, Richtstufe 7-8 mit Basis aus 5-6 und einer Herausforderung aus 9-10. Karte: https://lernapps.net/apps/map/musik.json (Entwurf).
Level:
1. intervall-hoeren (5-6, Schritt 4, öffnet 18, Lücke): Tonwiederholung, Schritt, Sprung hören.
2. Wiederholung intervall-benennen / intervall-qualitaet (5-6): bekannte Intervalle bis zur Oktave, rein, groß, klein; schon geübt von der App musik-tonhoehe-harmonik.
3. intervalle-erkennen-singen (9-10, Schritt 1, Lücke): alle Intervalle, auch übermäßig und vermindert; über der Klassenstufe, daher Herausforderung.
4. konsonanz-dissonanz (5-6, Schritt 7, Lücke), optional.
5. Singlevel: Intervall hören und singen (Mikrofon nur im Browser, keine Daten speichern). Machbarkeit bei der Musterseite prüfen; sonst entfällt das Level.
Thema: blühende Blumen (richtige Antworten lassen Blumen blühen; Level = Beete, Punkte = Blüten (guess)), kein Weltraum.
Didaktik: Punkte, Level, wenig Theorie; Hinweis nur nach einem Fehler, mit Verwechslung und Vergleichs-Hören. Unterschiede nach Musikalität: Stufen steigern sich.
Keine Geschichte. Sprache: Deutsch.
Recherche: Strang musik/tonhoehe-harmonik (Karte Musik, Entwurf). Kompetenzen nach Level, mit id und "Ich kann"-Satz der Karte:
- Level 1: intervall-hoeren (5-6/4, öffnet 18, Lücke): "Ich kann hören und beschreiben, ob eine Melodie einen Ton wiederholt, in Schritten geht oder springt."
- Level 2 (Wiederholung, geübt von musik-tonhoehe-harmonik): intervall-benennen (5-6/5): "Ich kann den Abstand zwischen zwei Tönen abzählen und mit dem Namen des Intervalls benennen."; intervall-qualitaet (5-6/6): "Ich kann Intervalle bis zur Oktave genau bestimmen: rein, groß oder klein."
- Level 3: intervalle-erkennen-singen (9-10/1, Lücke): "Ich kann alle Intervalle bis zur Oktave hören, benennen und singen, auch übermäßige und verminderte." (requires intervall-qualitaet, zielton-singen)
- Level 4 (später): konsonanz-dissonanz (5-6/7, Lücke): "Ich kann konsonante und dissonante Zusammenklänge hören und unterscheiden."
- Level 5 Singlevel (nach Level 1-3): gehört zu intervalle-erkennen-singen; zielton-singen (gesang-instrumentalspiel, 5-6/3, Lücke) ist Voraussetzung.
Fehlt in der Karte: nichts, was wir brauchen. Ich habe die Karte zu etwa 90 % lesen können; den Rest (Epochen, Popularmusik usw.) betrifft die App nicht.
Quellen geöffnet: https://lernapps.net/apps/map/musik.json (geprüft); https://de.wikipedia.org/wiki/Intervall_(Musik) "Intervall (Musik)" (geprüft; nur Fakten übernommen: Halbtonzahlen Prime 0 bis Oktave 12, rein/groß/klein, Tritonus, übermäßig/vermindert; Lizenz der Seite nicht sicher gelesen, daher keine Sätze kopiert). Kein Lehrplan nötig (Auftrag aus der Karte). Zweite Quellen (Artikel/Video je Kompetenz): nicht gesucht, die App hat wenig Theorie; Wikipedia genügt als Quelle für die Fakten. Eselsbrücken-Lieder werden nicht übernommen (Melodien sind urheberrechtlich geschützt).
Weg und Fehlvorstellung je Kompetenz:
- intervall-hoeren: Lernende hören eine Tonfolge und entscheiden gleicher Ton, Schritt oder Sprung; sie leiten es aus der Entfernung der Töne her (nah/weit). Rückmeldung fängt ab: kleiner Sprung wird als Schritt gehört (große Sekunde vs. kleine Terz).
- intervall-benennen / intervall-qualitaet: Lernende hören zwei Töne, schätzen den Abstand in Halbtönen und wählen den Namen; bei Fehlern spielt die App das gewählte und das richtige Intervall zum Vergleich. Rückmeldung fängt ab: Quarte/Quinte vertauscht, große/kleine Terz vertauscht, aufwärts/abwärts verwechselt.
- intervalle-erkennen-singen: Lernende hören auch übermäßige und verminderte Intervalle und ordnen sie über die Halbtonzahl ein; Rückmeldung fängt ab: Tritonus als Quarte oder Quinte "erkannt" (klingt gleich, wird verschieden benannt).
- konsonanz-dissonanz (später): Zusammenklänge hören und einordnen. Rückmeldung fängt ab: Quarte wird je nach Zeit und Satz verschieden bewertet.
- Singlevel: Lernende hören den Zielton und singen das Intervall; die App zeigt, ob die Tonhöhe getroffen wurde. Rückmeldung: zu hoch oder zu tief, mit Hinweis.
Umfang: Drin: Intervalle von Prime bis Oktave (Halbtöne 0-12: Prime, kleine/große Sekunde, kleine/große Terz, Quarte, Tritonus, Quinte, kleine/große Sexte, kleine/große Septime, Oktave), aufwärts und abwärts, später übermäßig und vermindert; Punkte und Level; Hinweis mit Vergleichs-Hören nach Fehlern; Singlevel nach Level 1-3 (nur wenn das Mikrofon im Browser trägt). Draußen: Konsonanz/Dissonanz (später), Noten lesen, Eselsbrücken-Lieder (Melodien geschützt), Zeitdruck, Speichern von Aufnahmen, Konto, Ranglisten. Datenbereich: alle 13 Intervalle von Prime bis Oktave; Grundton wechselt innerhalb eines festen Tonumfangs, der für Kinderstimmen singbar ist (im Plan festlegen) (guess). Sprachen: Deutsch, Texte in Message-Dateien (i18n vorbereitet).
Lerner-Check der Musterseite (selbst im Browser bei 360 px und 1280 px, ohne Unteragent): Alle drei Antworten sind erst nach "Anhören" wählbar; falsche Antwort zeigt Hinweis mit Verwechslung und zwei Vergleichs-Knöpfen; "Weiter" setzt den Fokus auf "Anhören"; kein Seitenüberlauf, keine Konsolenfehler. Gefunden und behoben: Knospen sahen aus wie Stecknadeln (jetzt Knospe mit Blatt); Antworten waren nach dem Antworten grau wie gesperrt (nur noch vor dem Anhören gedämpft); die richtige Antwort war nur durch Farbe markiert (jetzt zusätzlich "✓"); Knöpfe waren blau statt im Blumen-Grün (jetzt grün). Ob die Töne tatsächlich zu hören sind, konnte ich im Test-Browser ohne Lautsprecher nicht prüfen (kein Fehler beim Abspielen).
Fach-Check der Musterseite (selbst, ohne Unteragent): Schritt = 1 oder 2 Halbtöne (Sekunde), Sprung = ab 3 Halbtönen (Terz und größer), gleicher Ton = 0; stimmt mit der Halbton-Tabelle der Wikipedia-Seite und der Karte überein. Die Aufgaben sind Erkennen nach Gehör (nicht Wiederholen von Wissen); die falschen Antworten sind echte Verwechslungen. Anteil über das Wiederholen hinaus: Hörschulung, daher nicht als Anwenden gezählt; die Beete werden schwerer (mehr Antworten, feinere Unterschiede).
Überarbeitung der Musterseite nach der Rückmeldung des Erstellers ("Beschriftung 'eine Blume blüht' brauchen wir nicht", "Klick auf Weiter automatisch", "unterschiedliche Blüten wie ein Bouquet, Feuerwerks-Animation, von oben öffnend, je schwieriger spektakulärer"): Keine Beschriftung bei richtiger Antwort (nur für Screenreader "Richtig!"); nach einer richtigen Antwort kommt die nächste Aufgabe nach 1,6 s von selbst (Tick im Kern); nach einer falschen Antwort bleibt "Weiter" (guess: der Hinweis und das Vergleichs-Hören brauchen Zeit); das Bouquet wird von oben in SVG gezeichnet, jede richtige Antwort lässt eine Blüte wie ein Feuerwerk aufgehen (Blitz, Ring, Blütenblätter), Blüten je Beet in `src/data/blossoms.ts`. Offen: "Wiese als Hintergrund speichern" (Frage an den Ersteller).
Entscheidung nach dem Checkpoint der Musterseite (der Ersteller antwortete "ja, so den Rest bauen" und ließ die Frage zur Wiese offen): Die Wiese wird beides (guess): die gewonnenen Blüten bleiben auf dem Gerät erhalten und wachsen zu einer Wiese von oben (höchstens 90 Blüten, die ältesten fallen weg), und ein Knopf speichert die Wiese als Bild (PNG), das sich als Hintergrund nutzen lässt. Nach einer falschen Antwort bleibt "Weiter" (guess).
Übungsmuster (Fach Musik hat keine eigene Referenz; nächstes: Fremdsprachen, Hören): Lernende erkennen (Muster "assign, name, recognise"): Sie hören zwei Töne und wählen das Intervall aus Dingen derselben Art. Die Töne kommen aus dem Browser; jede falsche Wahl hat einen Hinweis mit der Verwechslung (Gehörbildung statt Theorie). Singlevel: hören, singen, Tonhöhe vergleichen. Die Töne werden bei jeder Runde neu gezogen (Seed).

Beet 3 und Singen (nach "ja, so den Rest bauen"): Beet 3 zeigt bei jeder Antwort beide Namen ("Kleine Terz (auch: übermäßige Sekunde)"), weil übermäßig/vermindert in gleichstufiger Stimmung gleich klingen; die Töne erklingen teils gleichzeitig. Beet Singen: Das Mikrofon trägt im Browser (Tonhöhe per Autokorrelation, an Sinustönen auf 0,01 Hz genau, mit simuliertem Mikrofon in Chromium durchgespielt); nichts wird aufgenommen, gespeichert oder gesendet; die Oktave ist egal; Treffer bis 50 Cent. Mit echter Stimme hat der Ersteller es in der Vorschau getestet und gab zwei Rückmeldungen (Abstand, "Nochmal singen" startet die Aufnahme; vorher: nach einem Fehlversuch den Singen-Knopf weglassen, eigenen Ton und Zielton anhören, zweiter Versuch mit Tonanzeige): umgesetzt.
Durchlauf und Barrierefreiheit (selbst, ohne Unteragent): Durchläufe je Beet als Playthroughs (beet-voll, hinweis, wiese, beet-2-zu, beet-2-hinweise, beet-3-voll, beet-singen), im Build und im Browser grün. Tastatur: Fokus geht nach "Anhören" zu den Antworten, nach "Weiter" zurück auf "Anhören"; reduzierte Bewegung schaltet die Blütenanimation ab; die Blumen haben Textalternativen ("x von y Blüten"); kein Seitenüberlauf bei 360 px und 1280 px, keine Konsolenfehler.
Gesamt-Lerner-Check und Fach-Check (selbst, ohne Unteragent): Wiese, Beet 1 bis 3 und Singen bei 360 px und 1280 px angesehen; Beet 2 mit 12 Antworten wurde auf zwei Spalten umgestellt, damit es nicht zu lang wird. Fach: Halbtonabstände aller 13 Intervalle stimmen mit der Tabelle überein; die Namen "auch: ..." stimmen mit der Enharmonik (übermäßige Prime = kleine Sekunde bis übermäßige Septime = Oktave).

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-interactive-design`.
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: ok

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

- Goal: what learners do in the app, what they learn.
  - Creator: "Musik: Intervalle hören."
- Learners: subject, school year, prior knowledge.
  - Creator: "Intervalle kenne sie schon" (Vorwissen: Intervalle sind bekannt).
  - Creator: "Mittelstufe" (genaue Klasse offen: 7-10).
  - Creator: "7/8" (Klasse 7/8).
- Model and focus: an app of the catalog (https://lernapps.net/apps/llms.txt) as model; what matters most (exercises,
  visualisations, game feel).
  - Creator: "Spielerisch fände ich cool, so mit richtiges Intervall löst Punkte, möglichst wenig Theorie"
  - Creator on singing: "Mikrofon nur im Browser, keine Daten speichern. Singstufe als eigenes Level"
- Hurdles: misconceptions and mistakes of the learners; the creator's examples and experiments.
  - Creator: "was sie falsch machen unterscheidet sich je nach Musikalität ;)"
- Content: who writes it (creator, you, from sources); own material (worksheets, tests).
  - Assistant proposed: Assistent schreibt Aufgaben und Hinweise, Töne im Browser erzeugt, kein eigenes Material. Creator: "Passt"
- Amount: how much content in the first version; what comes later.
  - Assistant proposed: Level 1-3 zuerst, Singlevel danach, Konsonanz/Dissonanz später. Creator: "passt"
- Languages: German only, or German and English. Never English only.
  - Creator: "Ja, nur Deutsch, aber i18n vorbereitet" (Texte in Message-Dateien, nur Deutsch ausgeliefert)
- Look and feel: calm like a worksheet, or like a game (colours, praise, effects); dark mode.
  - Assistant proposed: Spiel mit klaren Farben und Lob, ohne Blinken, Töne erst nach Klick. Creator: "Ich finde den Typonaut cool" (Vorbild: https://lernapps.net/apps/typonaut/)
  - Creator (Korrektur): "Das Thema anders. Kein Weltraum, sondern blühende Blumen" (Thema: blühende Blumen, kein Weltraum; Spielprinzip wie Typonaut)
- Terms: the creator's words for the main things in the app, used everywhere.
  - Assistant proposed: Intervall, Level, Punkte, Missionen. Creator: "passt alles"
  - Wegen des neuen Themas statt "Missionen": "Beete" für Level, "Blüten" für Punkte (guess); Creator bestätigt das noch.
- Finding the app: what teachers and parents would search for.
  - Assistant proposed: "Intervalle hören", "Gehörbildung Musik", "Intervalle erkennen Klasse 7 8". Creator: "passt alles"

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-interactive-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per part, as "Parts" of skill `lernapps-interactive-design` says: core, user
      interface, data, playthroughs, routes.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: los geht's

### Content method

<!-- One line each: the patterns and where; the figures and how they are made; the data files; each component, what it
checks and what it cannot; how a later agent adds a chapter. It becomes the content guide in Code. -->

Inhalt auf die Art `interactive` abgebildet:
- Beete (Level) sind Routen der App. Ein Beet = eine Kompetenz-Gruppe mit erlaubten Intervallen, Richtung (aufwärts/abwärts) und Blütenzahl, die zum Öffnen des nächsten Beets nötig ist. Beet 1: Schritt, Sprung, gleicher Ton (`intervall-hoeren`). Beet 2: Prime bis Oktave, rein/groß/klein (Wiederholung `intervall-benennen`, `intervall-qualitaet`). Beet 3: alle Intervalle inkl. übermäßig/vermindert (`intervalle-erkennen-singen`). Entscheidung (Tritonus, übermäßig/vermindert): In gleichstufiger Stimmung klingen z. B. kleine Terz und übermäßige Sekunde gleich. Deshalb zeigt Beet 3 bei jeder Antwort beide Namen („Kleine Terz (auch: übermäßige Sekunde)“); richtig ist der Halbtonabstand. Zusätzlich erklingen die Töne dort teils gleichzeitig; die Blüten (Dahlie, Sonnenblume, Strahlenblume) glühen und sprühen Funken. Beet 4 (Singen): kommt nach Beet 1-3, nur wenn das Mikrofon im Browser trägt. Konsonanz/Dissonanz: später.
- Rundenablauf: Lernende drücken "Anhören", zwei Töne erklingen (nacheinander, danach ggf. zusammen), wählen eine Antwort aus Dingen derselben Art; richtig: eine Blume blüht und gibt eine Blüte (Punkt); falsch: Hinweis mit Verwechslung, beide Intervalle zum Vergleich anhören, keine Strafe.
- Muster (Aufgabenart "zuordnen, benennen, erkennen"): "Hören und wählen": Auswahl aus 3 bis 13 Intervallnamen, je nach Beet; Fehler-Rückmeldung nennt die Verwechslung. Beispiel: gehört große Terz, gewählt kleine Terz: "Das war ein Halbton mehr: große Terz = 4 Halbtöne." Daten: `src/data/intervals.ts`.
- Muster "Hören und singen" (Beet 4): Zielton hören, das Intervall singen, Mikrofon bestimmt die gesungene Tonhöhe nur im Browser; nichts wird gespeichert oder gesendet; Rückmeldung zu hoch/zu tief/getroffen.
- Aus der Karte: Thema blühende Blumen; Gestalten und Bilder sind eigene, einfache SVG-Zeichnungen (Blumen, Beete) mit Textalternative; keine Fotos, keine Figuren aus Büchern, Filmen oder Marken.
- Töne: im Browser mit Web Audio erzeugt, kein Ton vor dem ersten Klick, kein Ton automatisch; die Töne gehören zur Aufgabe, deshalb braucht die App Ton (das kommt in `limits` des Katalogeintrags, auf Deutsch).
- Tonumfang (guess): Hörgrundtöne C4 bis G4; Singgrundtöne A3 bis D4, damit das Ziel für Kinderstimmen singbar bleibt.
- Ein späterer Agent fügt ein Beet hinzu, indem er einen Eintrag in `src/data/levels.ts` anlegt und eine Route in `src/app.yaml` ergänzt; ein neues Intervall oder eine neue Verwechslung kommt als Eintrag in `src/data/intervals.ts`.
- Kern (`src/core/index.ts`): reines TypeScript, Zustand ist einfaches JSON; `start(seed, route)` zieht die erste Aufgabe, `step(state, input)` nimmt Eingaben (Anhören, Antwort, Weiter, Wiederholen) und gibt den nächsten Zustand; kein `tick`, denn es gibt kein Zeitlimit. Zufall nur aus dem Seed.
- Oberfläche (`src/ui/`): Vue-Komponenten für Beetübersicht, Runde (Anhören, Antworten), Hinweis nach Fehler, Singrunde; sie halten keinen Spielzustand und erzeugen die Töne aus dem, was der Kern vorgibt. Alle Aktionen per Tastatur; kein Blinken; reduzierte Bewegung wird beachtet.
- Daten (`src/data/`): 13 Intervalle (Name, Halbtöne, Art rein/groß/klein/übermäßig/vermindert, typische Verwechslungen mit Meldung), Beete.
- Texte (`src/messages/de.json`): alle Lernertexte auf Deutsch, in Message-Dateien, i18n vorbereitet.
- Speicher: nur Lernstand (Blüten, geöffnete Beete) auf dem Gerät, höchstens 100 kB, nichts an andere Server; kein Einstellungsdialog.
- Durchläufe (`src/playthroughs/`): je Beet einer mit Seed, Route und Eingaben (richtige Antworten bis zum Öffnen des nächsten Beets) und einer mit falscher Antwort und Hinweis.
- Routen: `beet-1`, `beet-2`, `beet-3`, später `beet-singen`; ein Link `app/#beet-2` öffnet ein Beet.
- Was die App nicht kann: keine Zeitwertung, keine Noten, keine Rangliste, kein Speichern von Aufnahmen; wer nicht hören kann, kann die App nicht nutzen (in `limits`).


## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype interactive`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-interactive`.
- [x] Beet 1 als Musterseite: eine vollständige Runde (Anhören, Antwort wählen, Blume blüht, Hinweis mit Vergleichs-Hören nach einem Fehler), Töne per Web Audio erst nach Klick; zeigt das Aussehen, die Texte und den Ablauf für alle Beete.
- [x] Musterseite nach der Rückmeldung überarbeiten: ohne Beschriftung 'eine Blume blüht', nach einer richtigen Antwort automatisch weiter (Tick im Kern), Blüten von oben als Bouquet, die sich wie ein Feuerwerk öffnen, je Beet spektakulärer.
<!-- tasks: pattern (2 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [x] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
      Creator: ja, so den Rest bauen
- [x] Beet-Übersicht und Startseite: zeigt die Beete mit Blüten und was geöffnet ist, Lernstand auf dem Gerät speichern; die statische Startseite erklärt, was geübt wird, für wen und wie man beginnt.
- [x] Beet 2: bekannte Intervalle von Prime bis Oktave (rein, groß, klein), aufwärts und abwärts; zeigt die Verwechslungshinweise für Quarte/Quinte und große/kleine Terz.
- [x] Beet 3: alle Intervalle inkl. übermäßig und vermindert (Tritonus); zeigt die Halbton-Hilfe und die Herausforderung.
- [x] Beet Singen: Mikrofon im Browser prüfen (nichts speichern oder senden); trägt es, Singrunde mit Rückmeldung zu hoch/zu tief/getroffen, sonst Beet entfällt und der Plan hält fest, warum.
- [x] Durchläufe je Beet (richtig bis Beet geöffnet, falsche Antwort mit Hinweis) und Barrierefreiheit: Tastatur, 360 px, reduzierte Bewegung, Textalternativen der Blumen.
<!-- tasks: pages (5 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [x] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [x] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [x] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
      Creator: Nach den fixes merge
- [x] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [ ] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
# yaml-language-server: $schema=https://lernapps.net/apps/schemas/entry.v1.schema.json
title: Intervall-Garten
subject: musik
grades: [7, 8]
summary: >-
  Du hörst zwei Töne und sagst, welches Intervall sie bilden: erst Schritt oder Sprung, dann alle Intervalle bis zur
  Oktave. Jede richtige Antwort lässt eine Blüte wie ein Feuerwerk aufgehen, und deine Blüten wachsen zu einer Wiese,
  die du als Bild speichern kannst. Bei einer falschen Antwort hörst du die Verwechslung zum Vergleich. Im letzten
  Beet singst du das Intervall selbst ins Mikrofon.
url: https://mrsimpson.github.io/intervalle-wiese/
strand: musik/tonhoehe-harmonik
competencies: [intervall-hoeren, intervall-benennen, intervall-qualitaet, intervalle-erkennen-singen]
keywords: [Intervalle hören, Gehörbildung Musik, Intervalle erkennen Klasse 7 8]
limits: Du brauchst Ton (Lautsprecher oder Kopfhörer). Das Mikrofon ist nur für das Beet Singen nötig und bleibt freiwillig; nichts wird aufgenommen oder gesendet.
creator: { name: "@mrsimpson", url: "https://github.com/mrsimpson" }
source: https://github.com/mrsimpson/intervalle-wiese
commit: f2636ef0d2682da1949d0d5b45e5077a42de21b7
fitness:
  account: false
  install: false
  storage: device
  thirdParty: none
  checked: false
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

Commit; Checkpoint "Muster" bestätigt, Checkpoint "publish" bestätigt (der Ersteller sagte nach dem Test der Vorschau: "Nach den fixes merge"). Listing noch nicht angefragt.

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

Mehr als drei: Ausprobieren, Rückmeldung zur Musterseite (Bouquet, Wiese), "den Rest bauen", Mikrofon testen, GitHub-Repo, zwei Runden Rückmeldung zum Singen, Merge.

### Where I had to guess

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->

Begriffe Beete/Blüten; Tonumfang (Hören A3 bis A4, Singen A3 bis D4); "Weiter" nur nach einer falschen Antwort; Wiese beides (Gerät und Bild); Speicher-Schlüssel "intervall-garten" bis zum Listing; Toleranz beim Singen 50 Cent; Tonanzeige statt Spektrum; Schalter für Pages setzte der Ersteller (Proxy erlaubte es nicht).
