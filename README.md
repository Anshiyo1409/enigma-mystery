# ENIGMA 3.0 — Interactive Mystery Investigation Platform

A cinematic, responsive mystery-solving web application built with React, Vite, Framer Motion and Lucide icons.

## Included cases
1. The Midnight Mansion — Disappearance (Easy)
2. The Midnight Express — Missing Passenger (Medium)
3. The Cyber Heist — Digital Theft (Hard)
4. The Museum Cipher — Artifact Mystery (Medium)

Each case has its own fictional suspects, evidence, culprit and explanation.

## Features
- Interactive evidence connection board: select two collected clues and analyse their relationship
- Case-specific evidence links for all four investigations
- Animated page transitions and responsive detective dashboard
- Case archive with image-led cards and difficulty labels
- Case-specific briefings, clues and suspect profiles
- Evidence collection and personal detective notes
- Final verdict, explanation and score
- Progress saved in browser localStorage
- Docker development container
- Ready for GitHub and Vercel

## Run locally
Install Node.js 20 LTS or newer. Open this folder in VS Code and run:

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

## Docker
```bash
docker build -t enigma-mystery .
docker run --name enigma-app -p 5173:5173 enigma-mystery
```
Open http://localhost:5173.

## GitHub
Create an empty repository named `enigma-mystery`, then:

```bash
git init
git add .
git commit -m "Upgrade Enigma with interactive evidence connections"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/enigma-mystery.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username.

## Vercel
Import the GitHub repository into Vercel. Use the Vite preset, build command `npm run build`, and output directory `dist`.

## Notes
This is a frontend-only student project. Case progress is saved in the current browser using localStorage and is not synced between devices. The case artwork loads from Unsplash, so an internet connection is needed for those photographs. All case characters and events are fictional.
