# Working on AWS diagrams

- Keep diagrams self-contained and usable from a local file. Use inline SVG and local fragment references.
- Treat tooltip titles and descriptions as plain text. Never add real credentials or account details.
- After changing the inline CSS or JavaScript, run `npm run csp` and review the hashes alongside the source.
- Follow [CONTRIBUTING.md](CONTRIBUTING.md) for local checks. Keep Actions pinned to full commit SHAs and the auto-merge job free of checkouts.
