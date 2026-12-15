# Add your project to the wiki

You work in a **fork** of this repository, one fork per group. When you are done, you open a **pull request**. Your teacher reviews it and merges it, and your project appears on the wiki.

You need a free GitHub account (every group member).

## 1. Fork the repository (once per group)
1. One person opens this repository on GitHub and clicks **Fork**. Keep the default name.
2. In your fork: **Settings → Collaborators → Add people**. Add every group member and the others accept the invitation.

## 2. Copy the template
Clone your fork, or work in the browser with the GitHub web editor (press `.` in your fork).

1. Copy the folder `src/projects/_template`.
2. Name the copy `src/projects/project-documentation-<your-group-name>`. Use lower case, no spaces, for example `project-documentation-smart-labubu`.
3. Replace `YOURNAME` in the image links with `project-documentation-<your-group-name>`.

## 3. Fill it in
- `about.json`: title, year, one sentence, and the stats.
- `readme/*.md`: README, construction, timeline, learnings, result. Short texts, many photos.
- `images/`: all your photos and sketches. Link them from the pages as `/projects/project-documentation-<your-group-name>/images/<file>`.
- Optional: your Arduino sketch as `sketch.ino` in the project folder.

Look at the finished projects in `src/projects` for examples, for example `project-documentation-klangkurbler`.

Preview on your computer (needs Node.js):
```bash
npm ci
npm run dev
```

## 4. Commit and push
Commit to your fork's `main` branch as often as you like. Small commits with clear messages, and every member should commit something.

## 5. Open the pull request
1. In your fork click **Contribute → Open pull request** (target: this repository, branch `main`).
2. Title: your group name and project name.
3. Open it as **Draft** while you are still working. Click **Ready for review** when you are finished.
4. Paste the link to your pull request into the Moodle assignment.

A check builds the site on every pull request. If it shows a red cross, open the details, read the error and fix it in your fork. The pull request updates itself.

## Rules
- Only touch your own folder `src/projects/project-documentation-<your-group-name>`. Do not change other files.
- Do not commit the `node_modules` or `dist` folders.
- Images: JPG or PNG, under 2 MB each (reduce the size before you upload).
- Only upload photos of people if they agree.
