---
cssclasses: ["oc-wide", "oc-site", "oc-hub"]
tags: ["oc/hub"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] [[Chapters|Chapters]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] **[[Progress|Progress]]**

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], [null, "Progress"]]})
```

> [!subnav]
> **Overview** [[All-Time Stats|All Time]] [[Progress Report|This Week]] [[Quests and Records|Quests]] [[Badges|Badges]]

# Progress

> [!lede]
> Your level, quests, badges and the numbers behind them.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/decks", {silent: true})
```
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/game", {panel: "overview"})
```

## Revision tools
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/revstats")
```
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/xmark", {summary: true})
```
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/cards", {"items": [["All-Time Stats", "📈", "Everything, all time"], ["Quests and Records", "🗺️", "Quests and bests"], ["Badges", "🏅", "Bronze to diamond"], ["Weak Spots", "🔥", "Where marks are lost"], ["Progress Report", "📊", "This week vs last"], ["Focus Timer", "⏱️", "Timed sessions"]]})
```

> [!pagefoot]
> [[00 Home|⌂ Home]]
