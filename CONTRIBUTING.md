# Contributing

Open [the ECS diagram](aws-ecs-diagram.html) directly in a browser. No server or build is needed.

Use Node.js 26 and Chrome for the development checks. If using Chromium, set `CHROME_PATH` to its executable path.

```sh
npm ci --ignore-scripts
npm run lint
npm test
npm audit
```

When editing the inline style or script, run `npm run csp` before testing to refresh the content security policy. The browser test checks offline rendering, SVG links and tooltip behavior. For layout changes, also inspect the diagram at narrow and wide widths.

Run `actionlint` after workflow edits. Open a PR against `main` with a conventional title such as `docs(ecs): clarify the request flow`. Describe the change and what you tested.
