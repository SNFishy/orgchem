# Help: start here

## Install
**PC (Windows or Mac)**
1. Unzip `Physics.zip` anywhere (e.g. Documents).
2. Open Obsidian, choose **Open folder as vault**, and pick the `Physics` folder.
3. When asked, click **Trust author and enable plugins**. The Home page opens by itself.

**iPhone**
1. Save `Physics.zip` to Files and tap it to unzip.
2. In Files, move the `Physics` folder into **On My iPhone › Obsidian**.
3. Open Obsidian, pick the **Physics** vault, then tap **Trust author and enable plugins**.

**Syncing**: open the [[Sync]] page on each device and sign in with the same email. Your phone, your PC and the [Physics web app](https://snfishy.github.io/orgchem/physics/) then share one set of progress. Until you sign in, each device keeps its own.

## Updating without losing anything
Everything that is yours lives in folders that are **never inside a download**, so a new version cannot overwrite them:
- `_My Data` : progress, ticks, scores, spec ratings, to-dos, focus log, marks and notes from working pages
- `_My Work` : photos you add to working pages
- `8 My Working` (inside each module) : photos and pages from before December 2026
- `_attachments` : pictures you pasted into notes
- `_Backups` : an automatic copy of `_My Data` for each of the last 14 days you used the vault

**Computer (Windows or Mac):** unzip the new `Physics.zip`, then drag the new `Physics` folder onto the place where your current one is and choose **Replace the files in the destination** (Windows) or **Merge** (Mac: hold Option while dragging). Windows merges folders, so your own folders stay. Do not delete the old folder first.

**iPhone:** the Files app replaces whole folders instead of merging. So: rename your current vault folder to `Physics old`, put the new `Physics` folder in **On My iPhone › Obsidian**, then copy these from `Physics old` into the new `Physics` folder if they exist: `_My Data`, `_My Work`, `_attachments`, `_Backups`. If `Physics old` has no `_My Data` yet (first update), copy its `_Data` folder across and rename that copy to `_My Data`. Check the new vault shows your progress, then delete `Physics old`.

If something ever looks wrong, your last 14 days are in `_Backups/data/<date>/`: copy the files from a day you trust back into `_My Data`.

## Is my progress saving?
Every trainer shows **answered today** and an **all time** count that go up with each answer. A definition, equation or card only counts as *learnt* after you get it right twice, so the learnt number moves more slowly than the answered number. Home, Progress and module pages left open in another tab now redraw when you come back to them. If a number ever looks stuck, press the button below. It writes a test value and reads it back.

```dataviewjs
await dv.view("_Scripts/diag")
```

## Getting around
- **Home** is your dashboard: Daily 10, progress rings for every module, today's to-dos and suggestions.
- The bar at the top of every page goes to Modules, Spec, Trainers, Look Up, Exams, 3D, To-Do and Progress.
- Every week/lecture page has tabs for its Notes, Definitions, Equations, Derivations, Cards and Questions.
- **Search** finds notes, definitions and equations across all modules.

## Specification (red, yellow, green)
**Spec** in the top bar lists every topic and "I can" skill, lecture by lecture. Tap 🔴 don't know it, 🟡 getting there or 🟢 confident; tap again to clear. Filter to see only your reds. Each notes page has the same ratings at the bottom.

## Slides
Every week page has a **Slides** tab with the original lecture PDF. Weeks with no slides in your files say so.

## Side by side (split screen)
- Clicking any problem sheet, answers PDF, past paper or a lecture's **Slides** tab opens it **beside** the page you are on (computer and iPad), or in a **new tab** on iPhone, so your notes or trainer stay open.
- Every further file reuses that same side pane, so tabs don't pile up.
- Change this with the three buttons at the top of any Sheets or Past Papers page: **Split screen**, **New tab** or **Same tab**.
- The **◫** button at the right of the top trail opens the page you are on side by side (not on iPhone, which has no split view).

## Focus Timer
- Progress → Focus Timer. **Pomodoro** (presets or your own focus, break and long break lengths) or **Stopwatch**.
- Options: long break every few sessions, auto-start next, sound when done, keep screen on, daily goal, +5 min, break now, skip break, Zen (clock only).
- Pick a module, type what you're doing or choose a to-do. **Log it** adds minutes you did away from the timer.
- Stats tab: today, last 7 days, goal streak, time by module. Log tab: recent sessions, each can be deleted.
- A yellow pill in the top trail shows the running timer on every page.

## Working out pages
- On any sheet or past paper, **✍️ My working** opens that paper's own page.
- **Attempts**: one tab per go at the paper. Mark each as open book, timed or redo. **＋ New attempt** copies the question list with the marks cleared.
- **Photos**: small tiles instead of full-width pictures. Tap one for the viewer: zoom, rotate, step through, label it with a question number, move it to another attempt. Add from camera or library, paste, or drag files in. ▭ switches to large pictures.
- **Marks by question**: type what you got and what it was out of, and flag each ✓ right, ~ partly, ✗ wrong or ? not learnt yet. The total fills in by itself and **✓ Tick on checklist** sends it to the sheet or paper checklist.
- **Mistake Log** (Exams page, or the button on any working page): every question flagged ✗, ~ or ? across all modules, until you tick it fixed.
- Pictures and notes from the older working pages still show here. Nothing from before was moved or deleted.

## 3D models
- **3D** in the top bar, or the 3D tab inside a module. Lecture notes link to the models that go with them.
- Drag to turn, pinch or scroll to zoom. Sliders and buttons change the physics; the strip at the bottom shows live numbers.
- ⏸ pauses, 1× changes speed, ↺ resets, ⛶ goes full screen.
- 95 models. The main 3D page has a tab for each module with its models as tiles underneath: Planetary Science 23, E&M 20, Quantum 19, Maths Methods 23, Statistical Physics 10, Maths for Physics 17, Practical Astrophysics 12, Astrophysical Processes 18. A model that belongs to two modules shows under both.

## Mistake Log that comes back
On a working page, flag a question ✗, ~ or ? and it lands in the [[Mistake Log]]. A **🚦 Topic** box appears next to the note: pick the specification topic and it turns red (yellow for partly) on the [[Specification]] straight away. Press **✓ Fixed** once you have redone the question. It returns after 3 days, then 7, then 21. **✓ Still got it** moves it on, **✗ Forgot** sends it back to the start and turns the topic red again. Three passes and it is mastered.

Past paper working pages start with the paper's question numbers and marks already filled in, so you only type what you got. If a page is empty, press **Fill in this paper's questions and marks**. A few papers (QP 2016 to 2018 and the PS ICA) have no marks printed in a form that could be read, so add rows by hand there.

## Mock Exam
[[Mock Exam]] (on the Exams page) builds a fresh paper from the question bank. Choose the module or Mixed, 20 to 100 marks, and the pace. It can lean towards your red and yellow topics, use past paper questions only, or skip what you already got right. A countdown runs while you write on paper or type. Then mark each answer against the model answer. Your percentage, grade band and weakest lectures are saved under Past mocks, and dropped marks go into Redo Mistakes. A mock in progress survives closing the app.

## Revision Plan
[[Revision Plan]] (on the Exams page) needs at least one exam date, which you can type right there. It builds a day by day timetable: red topics first, timed papers in the last 12 days before each exam, and a final run-through the day before. Set the study time per day and a rest day. Tick a task and the plan reflows. **＋ Add to my To-Do** copies today's tasks into the To-Do list. It warns you when the work does not fit.

## Derivation Player
At the top of every lecture's Derivations page, and for all modules on [[Derivation Player]] (on the Trainers page). Think of the next line, press **Reveal** (or Space), then **✓ I had that line** (Y) or **✗ Missed it** (N). **💡 Hint** shows the first few words. Getting every line marks the derivation as learnt, the same as the Derivation Builder.

## Numeric Drill
Trainers, then Numeric Drill. Exam-style calculations where the numbers change every time, so you practise the method and not the answer. Type your answer as `3.2e5` or `3.2 x 10^5`. You get it right if you are within 2%. If you are out by a power of ten it tells you so. Every question shows the worked steps afterwards. 74 question types across PS, EM, QP and MM3, including 15 on special relativity.

## Formula Sheet Quiz
Trainers, then Formula Sheet Quiz. Pick a module and lecture and it shows that lecture's formula sheet with parts blanked out. Choose what to hide: right-hand sides, left-hand sides, whole equations or the names. Say or write it, tap to reveal, then mark "Had it" or "Missed". It counts toward the same equation progress as the Equation trainer.

## Units and Dimensions
Trainers, then Units and Dimensions. Three modes: pick which expression has the right dimensions, write a derived unit in SI base units, and a unit checker where you type two units to see if they match (for example `T` against `kg s^-2 A^-1`). Use the checker on an answer before you write it down.

## Explain it back (3D models)
Every 3D model now has two questions under "🧠 Explain it back" in the side panel. Say the answer out loud, show the model answer, then mark whether you said it.

## Weekly Review
Progress, then Weekly Review. One page for the week: questions, accuracy, focus time and days studied against last week, a bar for each day, time by module, what went well, what slipped, and a list for next week that you can send to your To-Do with one tap. Use "Earlier" to look at past weeks.

## Past papers: two checklists
- Each paper has **📖 Open book redos** (Open 1 to 3) and, separately, **⏱ Timed, closed book** (Go 1 to Go 5). Both take a score.

## Trainers (18)
Daily 10, Definition Test (shows x/number learnt), Definition Recall, Equation Recall, Equation Match, Symbols and Units, Derivation Builder, Fill the Gap, Flashcards, Question Bank, Quick-fire Quiz, True or False, Explain Why, Speed Round, Redo Mistakes, Numeric Drill, Formula Sheet Quiz, Units and Dimensions. Each one can be filtered to one module or one week.

## To-Do
Type tasks in plain English, e.g. `EM PST4 fri ! 1h` (module, due day, important, time). **Plan my day** fills today with your most urgent tasks plus suggestions. Set exam dates on each module page (📅) to get countdowns.

## Adding new material
Term 2 modules, and any week, sheet or paper not released yet, already have empty slots marked "to come". Put the PDF in that module's `Files` folder and ask Claude to "fill in <module> <week>". The new notes and questions then show up in every trainer, and the progress numbers update.
