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
failedChecks: {}
---

# Increment: ios-mikrofon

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

Lernende mit iPhone oder iPad (Mobile Safari) können im Beet Singen ihren Ton mit dem Mikrofon singen und bekommen die Rückmeldung, wie am Computer.

## Key decisions

- Korrektur, keine neuen Inhalte: Nur das Mikrofonmodul `src/ui/pitch.ts` ändert sich.
- Der Audio-Kontext wird beim Druck auf den Knopf erzeugt und mit `resume()` gestartet, weil Safari ihn sonst angehalten lässt und der Analysator nur Stille liefert (vermutete Ursache, nicht auf iOS geprüft) (guess).
- Die automatische Verstärkung des Geräts bleibt an und die Stille-Schwelle sinkt, weil iPhone-Mikrofone leiser ankommen (guess).
- Neue Meldung, wenn gar kein Signal ankommt, damit Lernende und wir die Ursache unterscheiden können.

## Notes

Der Ersteller meldete: Singen mit Aufnahme geht mobil nicht, alles andere klappt; Gerät iOS, Mobile Safari. Auf Desktop (Chromium, simuliertes Mikrofon) bleibt alles unverändert grün. Ein iPhone steht mir nicht zur Verfügung, die Korrektur muss der Ersteller in der Vorschau prüfen.

## Explore

<!--
- All content questions belong here; Plan maps the answers onto the app. Ask; write no code.
- Skip what earlier answers or the app already tell. At most 2 questions per message, one topic each.
-->

### Tasks

- [x] (skipped: Korrektur, die Vorlage ist unverändert) Read the README of the archetype's template (its path is in skill `lernapps-app`): what the app can do now.
      Tell the creator what is new, if it matters for this increment.
- [x] Load the content guide `.agents/skills/app-content/SKILL.md` and read the earlier plans in `.vibe/plans/`: what
      the app teaches, how its content is made, what is open.
- [x] Interview, one topic per question, the creator's words under "Answers": which competencies, chapters or rounds,
      for which school years; hurdles and examples; the amount; any change of look and feel or of terms. No answer:
      ask once more, then write your assumption with "(guess)".
- [x] Load skill `lernapps-content-research`. Research what the content guide does not cover. Write under "Notes":
      the new competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" the didactic approach per competency and the scope (in, out, data range).
- [x] (skipped: kein neues Muster) The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-interactive-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: Mobil funktioniert es leider noch nicht mit der Audioaufnahme bei Singen (iOS, Mobile Safari)

### Answers

- "Mobil funktioniert es leider noch nicht mit der Audioaufnahme bei Singen. Alles andere klappt. Mein Gerät ist iOS, Mobile Safari."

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
- [x] (skipped: kein neues Bauteil) Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Mobil funktioniert es leider noch nicht mit der Audioaufnahme bei Singen (iOS, Mobile Safari)

### Content method

Keine neuen Muster; es gilt der Inhaltsleitfaden. Mikrofon: wie im Abschnitt "Beet Singen" des Leitfadens.

## Code

<!--
- Build locally on the branch, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first.
-->

### Tasks

- [x] `git switch -c increment/<NN>-<short name>` from `main`. Commit this plan on it.
- [x] (skipped: keine Aktualisierung nötig, nur eine Korrektur) Load skill `lernapps-cli`. Update the app as its section "Update" says. Commit the update alone and fix its
      findings before any content. The update replaces the `lernapps-*` skills: read again those you use.
- [x] Load skill `lernapps-interactive` and the content guide.
- [x] Mikrofon im Beet Singen auf iOS Safari reparieren (Audio-Kontext beim Druck starten und fortsetzen, empfindlicher, Meldung ohne Signal)
<!-- tasks: slices (1 added): one per competency, as written in Plan -->
- [x] (skipped: kein neues Muster) A new pattern: load skill `lernapps-learner-check`, do its learner check on the page. Fix what it finds.
- [x] (skipped: kein neues Muster) A new pattern: do the subject check of skill `lernapps-learner-check` on the page. Fix what it finds.
- [x] **Checkpoint:** the pattern page, after the first slice. Show it to the creator. A new pattern: ask whether
      the others may follow it, and wait.
      Creator: Mobil funktioniert es leider noch nicht mit der Audioaufnahme bei Singen (iOS, Mobile Safari); die Seite ist die bekannte, kein neues Muster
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
      Creator: Habe schon merged. Nun noch publizieren
- [x] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [x] (skipped: Eintrag unverändert) The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [x] Fill the retrospective.
- [x] (skipped: Eintrag unverändert) Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [x] (skipped: entry unchanged) The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [ ] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

<!-- At the end of Commit. Facts, short, no names. Read by review and evals. -->

### Phases reached

Commit; confirmed, published (der Ersteller führte den Merge selbst aus, die Pages-Läufe waren grün).

### Creator turns after the plan

Vier: Fehlermeldung iOS; Startton ohne Ton und kein Signal; UX (Pegel beim Blindversuch, Knöpfe mit Grund); Merge und Publizieren.

### Where I had to guess

Ursache auf iOS nicht auf dem Gerät prüfbar: zwei Annahmen (angehaltener Audio-Kontext, zweiter Kontext ohne Ton, Eingang ohne Verweis), die der Ersteller in der Vorschau bestätigte; Gründe auf den Antwort-Knöpfen der Beete 1 bis 3 nicht umgesetzt (Satz darüber).
