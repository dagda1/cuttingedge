---
meta:
  title: Your AI bill is a code quality problem
  description:
  date: '2026-12-12T00:00:00.000Z'
  tags: ['AI', 'slop']
---

## The LLM's goal is plausible, not correct

An LLM is not trying to write correct code. It is trying to get something working as quickly as possible. Whatever gets it there fastest is what it does. It duplicates, weakens type systems and writes tests that never fail. It does not care about performance.

All it needs is something on the screen, by whatever means possible. It copies instead of reusing, loosens a type to silence an error and rewrites a test that gets in the way.

That shows up as five bills:

## The lost sale

### Symptom

The LLM was asked for a feature. Its job is done the moment something appears on screen that looks right. Nothing in that goal says how long the page should take to get there.

So it skips everything we do to make sites fast. No code splitting, so every page ships the code for every other page. Whole libraries imported to use one function. Images at full size. Requests made one after another when they could run together. None of this breaks anything. The page works, the checks pass, and nobody is told it is slow.

Your customers find out first. They're on a phone, the page takes several seconds, and they don't wait. That is a sale you paid to attract and then lost at the door.

### Solution

Set a threshold. Decide what the business needs, such as how fast the checkout must load on a phone, and make the CI build fail when a change goes over it. Speed then becomes something the LLM has to meet, the same as compiling. The limit comes from the business case, not from whether the feature got finished.

This is not an LLM check. It costs you nothing in tokens, and it makes sure the product meets what the business needs.

## The AI bill

### Symptom

The LLM gets used for everything, including jobs a script does better. Ask it to find an unused import or a banned pattern and it reads the whole file and bills you for every token. A linter does the same job in milliseconds, for nothing.

### Solution

Don't pay an LLM to do what traditional tools can do. Put very strict lint rules and plain bash checks first, so the AI only gets the work that needs it.

## The prompting bill

### Symptom

Most teams build features by typing at the AI. Every developer words it differently, every time. The LLM fills the gaps with guesses, builds the wrong thing and gets corrected in another prompt, then another. Each round re-reads the code and bills you for it. The same request from two developers gives two different results.

### Solution

Stop typing and start specifying. Agree one spec format and use it for every feature: what it must do and the non-functional requirements, such as how fast, how big and how secure. The LLM gets the whole goal once, at the start, and creates what is specified and nothing more. Fewer rounds, fewer tokens, and the same result whoever asks.

## Bloat

### Symptom

Massive files. The same code duplicated everywhere. Its own versions of things open source solved years ago. A copy can't break anything that already works, so the LLM copies. It then has to read all of it before it changes anything, and every new feature is an explosion of code, tests and nightmares. Everything it touches costs more than the last time.

### Solution

Use open source. It is cheap for an AI to use: it already knows the library and never has to open its files.

Then block the copies. A duplication check and an unused-code check cost nothing in tokens, and they fail the build when the LLM writes a second version of something that already exists.

## The CI bill

### Symptom

AI produces far more commits and pull requests than a team ever did, and the whole pipeline runs for every one. The builds inside it get longer too, because there is more code to compile and bundle each time. More runs, and each one slower.

Then there are the tests. The LLM writes the code first and wraps tests around it, with one goal: that they pass. Some always pass, because everything is mocked. Others pass when they feel like it, and every flaky failure is a paid re-run. Each change to the code means the AI has to update them, burning tokens as it goes.

### Solution

Stop running everything every time. Make the checks run automatically on the developer's machine before anything can be pushed. It isn't a choice, so a failure is caught there and never becomes a paid run. In CI, put the cheapest checks first and stop at the first failure. Build and test only what a change affects. Cancel a run when a newer commit replaces it.

Write tests up front. A test written before the code says what the code must do. One retrofitted around finished code only says what the code already does.

Run static analysis on the tests themselves, and review what is left. The question for every test is whether it would fail if the feature broke.

## Stop the rot

Slop is costing you in dollars and in productivity, and it gets worse with every feature built on top of it. The longer you leave it, the bigger the bill. Stop the rot now.
