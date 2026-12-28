# React Basic

In this workshop, we will build a simple todo app with React, TypeScript and Tailwind CSS.

## Getting started

Use a version of Node.js supported by Vite (22.12 or later; Node 24 LTS is recommended).

```bash
npm install
npm run dev
```

Open the address shown in the terminal in your browser.

## App structure

- App: holds the app's data and functions.
- TodoList: receives an array of tasks and displays the list.
- TodoCard: displays one task.

## Training camps

| Branch | Exercise |
| --- | --- |
| `01-components` | Static array, components, interfaces, props, map and keys |
| `02-state` | useState, input and adding tasks |
| `03-delete` | Deleting tasks and passing functions through props |
| `04-solution` | Complete basic app |
| `05-task-actions` | Bonus: task count, add to start and clear all |
| `06-search` | Bonus: search tasks and show matching results |
| `07-completed` | Bonus: mark tasks as completed |
| `08-bonus-solution` | Complete bonus app |

The bonus camps are optional. Try them if you finish early or want to practice at home. They use only the concepts from the workshop.

Each new camp includes the solution to the previous camp. Follow EXERCISE.md and the TODO comments in the code.

## Moving to the next branch

Before switching branches, save your changes with a local commit or a stash.

Start with:

```bash
git switch 01-components
```

When you finish the first camp:

```bash
git add .
git commit -m "Complete camp 1"
git push origin HEAD
git switch 02-state
```

Repeat with the appropriate branch name for the next camp.

To return to saved work, switch back to the original branch. If you used a stash, use `git stash list` to find it and apply the matching stash with `git stash apply`.

## Need help?

Use the prompt in AI-HELP.md to get hints without revealing the solution.

## Checks

```bash
npm run lint
npm run build
```
