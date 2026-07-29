# Multi-Agent Systems

The source repository for the Multi-Agent Systems blog.

## Website

- Published site: [https://agentfoundryai.github.io/multi-agent-systems/](https://agentfoundryai.github.io/multi-agent-systems/)
- Part 1: [Why We Need Multi-Agent Systems](https://agentfoundryai.github.io/multi-agent-systems/blog/multi-agent-systems/why-we-need-multi-agent-systems)
- Part 2: [Core Building Blocks of a Multi-Agent System](https://agentfoundryai.github.io/multi-agent-systems/blog/multi-agent-systems/core-building-blocks)
- Part 3: [Centralized, Decentralized, and Hybrid MAS Architectures](https://agentfoundryai.github.io/multi-agent-systems/blog/multi-agent-systems/centralized-decentralized-hybrid-architectures)
- Local preview: [http://localhost:3000/multi-agent-systems/](http://localhost:3000/multi-agent-systems/)
- Local article: [http://localhost:3000/multi-agent-systems/blog/multi-agent-systems/why-we-need-multi-agent-systems](http://localhost:3000/multi-agent-systems/blog/multi-agent-systems/why-we-need-multi-agent-systems)

## Publishing

Write each article once in `blogs/`. Docusaurus reads that directory directly,
so no copy or synchronization step is required.

```text
Write in blogs/
      ↓
Git push
      ↓
Docusaurus reads the same file
      ↓
GitHub Pages publishes it
```

To preview the site locally:

```bash
cd website
npm install
npm start
```

Pushing to `main` triggers the GitHub Pages deployment workflow.

## Contributing

Changes must be made on a branch and merged through a reviewed pull request.
See [CONTRIBUTING.md](CONTRIBUTING.md) for the validation, preview, review, and
publishing workflow.
