---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, as in the app's first plan. Allowed values: explainer, interactive, quiz.
archetype: interactive
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs of this increment, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: { checks-pass: 1 }
---

# Increment: fuenf-wuensche

<!--
For you, the assistant. One increment of a published app: new competencies, chapters, pages, rounds, questions, or a
correction. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Content method and Retrospective, in the creator's
  language. Delete the comment of a section once the section is filled.
- The first version's decisions stand: archetype, content method, content guide. Never change an earlier plan.
- Work on the branch `increment/<NN>-<short name>`. Until Commit everything is local: push nothing.
-->

*Started 2026-12-10. Explore, Plan, Code, Commit.*

## Goal

Lernende kommen in allen Beeten ohne Scrollen weiter, sehen in den Beeten 2 und 3 die Halbtonschritte, hören in Beet 3 die Akkorde auch einzeln, und singen in Beet Singen das gefragte Intervall klar vor Augen und können sich vorher auf den Grundton einsingen.

## Key decisions

- "Weiter" steht nach einer falschen Antwort neben "Nochmal anhören" (oben, in einer Reihe) und nicht mehr unten im Rückmeldungskasten, damit niemand scrollen muss.
- Beet 2 bekommt den Tritonus dazu: alle 13 Halbtonschritte von 0 bis 12 (guess: "alle Halbtonoptionen" heißt alle Intervalle von Prime bis Oktave).
- Auf den Antwortknöpfen der Beete 2 und 3 steht unter dem Namen klein "N Halbtöne" (Beet 1 nicht, dort sind es Gruppen).
- Beet 3: nur noch Akkorde (gleichzeitig); neuer Knopf "Töne einzeln hören" spielt dieselben zwei Töne nacheinander; er zählt wie Anhören (guess). Beet 3 hatte schon alle 13 Intervalle, dort ändert sich bei den Optionen nur die Halbtonanzeige (guess).
- "Hör dir zuerst die Töne an" liegt als Schleier über den Antwortknöpfen, die Höhe bleibt gleich.
- Beet Singen: neuer Knopf "Auf den Grundton einsingen": spielt den Grundton, danach hört das Mikrofon zu und die Tonanzeige zeigt, wie weit du vom Grundton entfernt bist; kein Ergebnis, keine Blüte. Das gefragte Intervall steht groß in einer hervorgehobenen Karte mit Halbtonzahl.

## Notes

<!-- New competencies by chapter (ids of the strand), didactic approach, scope, sources and licences, open questions. -->

## Explore

<!--
- All content questions belong here; Plan maps the answers onto the app. Ask; write no code.
- Skip what earlier answers or the app already tell. At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Read the README of the archetype's template (its path is in skill `lernapps-app`): what the app can do now.
      Tell the creator what is new, if it matters for this increment.
- [x] Load the content guide `.agents/skills/app-content/SKILL.md` and read the earlier plans in `.vibe/plans/`: what
      the app teaches, how its content is made, what is open.
- [x] Interview, one topic per question, the creator's words under "Answers": which competencies, chapters or rounds,
      for which school years; hurdles and examples; the amount; any change of look and feel or of terms. No answer:
      ask once more, then write your assumption with "(guess)".
- [x] (skipped: keine neuen Kompetenzen, nur Bedienung) Load skill `lernapps-content-research`. Research what the content guide does not cover. Write under "Notes":
      the new competencies by chapter with their ids, the sources you opened.
- [x] (skipped: keine neuen Kompetenzen, nur Bedienung) Write under "Notes" the didactic approach per competency and the scope (in, out, data range).
- [x] (skipped: kein neues Muster) The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-interactive-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: Passt. Noch ein Fehler: obwohl zu hoch gesungen wurde, wurde bei Singen "deutlich zu tief" angezeigt

### Answers

- "Das Weiter als Schaltfläche neben „nochmal anhören", nachdem man geantwortet hat, damit man nicht scrollen muss."
- "Beet 2: Anzahl der Halbtonschritte auf den Buttons anzeigen; „hör Dir zuerst die Töne an" als Overlay über den Buttons, damit das UI nicht springt; alle Halbtonoptionen anzeigen."
- "Beet 3: nur Akkorde; eine Option, die Töne einzeln zu hören; alle Halbtonoptionen anzeigen."
- "Beet Singen: eine Option, sich auf den Grundton einzusingen; das Intervall klarer hervorheben, das gesungen werden soll."

## Plan

<!--
- Map the new content onto the app with the guide's patterns. The creator confirms the plan in one read.
- After the yes you work on your own.
-->

### Tasks

- [x] Load skill `lernapps-content-growth`. Add the tasks of Code as slices, one per competency, in the guide's
      order, one call each: `npx --no -- lernapps plan add --at slices "<task>"`. Say in each which sub-agent may
      write it in parallel, if any.
- [x] Write "Content method": the guide's patterns, figures and components per slice. Anything new: map it as skill
      `lernapps-interactive-design` says, and say why the guide's patterns do not fit.
- [x] (skipped: kein neues Bauteil, kleine Änderungen an bestehenden Seiten) Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Passt.

### Content method

Kein neuer Inhalt, nur Bedienung. Es gilt der Inhaltsleitfaden ("Hören und wählen", "Hören und singen"). Neu im Leitfaden: Halbtonanzeige, Weiter-Reihe, Einzeln-Hören in Beet 3, Grundton einsingen.

## Code

<!--
- Build locally on the branch, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first.
-->

### Tasks

- [x] (skipped: Arbeit auf dem vorgegebenen Branch claude/optimistic-lovelace-30rjcb) `git switch -c increment/<NN>-<short name>` from `main`. Commit this plan on it.
- [x] (skipped: keine Aktualisierung nötig) Load skill `lernapps-cli`. Update the app as its section "Update" says. Commit the update alone and fix its
      findings before any content. The update replaces the `lernapps-*` skills: read again those you use.
- [x] Load skill `lernapps-interactive` and the content guide.
- [x] Alle Beete: Weiter neben Nochmal anhören (kein Sub-Agent, gemeinsame Datei App.vue)
- [x] Beet 2 und 3: Halbtöne auf den Knöpfen, Schleier statt Hinweiszeile, Tritonus in Beet 2, Beet 3 nur Akkorde mit Knopf Töne einzeln hören (kein Sub-Agent)
- [x] Beet Singen: Grundton einsingen, Intervall hervorgehoben, weit daneben ohne Richtung (kein Sub-Agent)
<!-- tasks: slices (3 added): one per competency, as written in Plan -->
- [x] (skipped: kein neues Muster, bekannte Seiten) A new pattern: load skill `lernapps-learner-check`, do its learner check on the page. Fix what it finds.
- [x] (skipped: kein neues Muster, bekannte Seiten) A new pattern: do the subject check of skill `lernapps-learner-check` on the page. Fix what it finds.
- [x] **Checkpoint:** the pattern page, after the first slice. Show it to the creator. A new pattern: ask whether
      the others may follow it, and wait.
      Creator: Ja, Pull Request öffnen und Vorschau bereitstellen
- [x] Update the content guide so that it describes the app as it is now (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every changed screen, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.

## Commit

<!--
- Publish with the creator's yes. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
-->

### Tasks

- [x] Load skill `lernapps-github`. Push the branch, open the preview pull request and see its checks to green, as it
      says.
- [x] **Checkpoint:** publish. Show what the increment adds and the preview link. Ask whether it may go online. Stop
      and wait for the yes.
      Creator: Fast perfekt. Nur noch spacing zwischen dem Button und dem Ergebniskasten, dann merge
- [x] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [x] (skipped: Eintrag unverändert) The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [x] Fill the retrospective.
- [x] (skipped: Eintrag unverändert) Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [ ] The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [ ] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

<!-- At the end of Commit. Facts, short, no names. Read by review and evals. -->

### Phases reached

Commit; Plan bestätigt, Veröffentlichen bestätigt, Pull Request 3 per Squash-Merge in main, Pages-Lauf grün.

### Creator turns after the plan

Fünf: Fehler beim Singen (zu hoch/zu tief); Pull Request und Vorschau; Fehler und Richtiges nach falscher Antwort nicht sichtbar (Ideen); Karten in Rot umsetzen; Abstand, dann Merge.

### Where I had to guess

Ursache von "zu tief" bei zu hohem Singen nicht nachgestellt: Annahme Oktavfaltung, Hinweis ohne Richtung ab 300 Cent. Arbeit auf dem vorgegebenen Branch statt `increment/03-...`. Beet 3 hatte schon alle 13 Intervalle; "alle Halbtonoptionen" dort als Halbtonanzeige gedeutet.
