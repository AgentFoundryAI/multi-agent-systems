# Contributing

All changes must go through a pull request. Do not commit or push directly to
`main`.

## Workflow

```text
Create a branch
      ↓
Make and preview changes
      ↓
Open a pull request into main
      ↓
PR Blog Validation builds the website
      ↓
Review the downloadable website artifact
      ↓
Code-owner approval
      ↓
Merge into main
      ↓
GitHub Pages publishes the public website
```

## Create a change

```bash
git switch main
git pull --ff-only
git switch -c blog/short-description
```

Make the change and validate it:

```bash
cd website
npm ci
npm run build
cd ..
```

Commit and push the branch:

```bash
git add <changed-files>
git commit -m "docs: describe the blog change"
git push -u origin blog/short-description
```

Open a pull request targeting `main`. The `PR Blog Validation / Build
Docusaurus` check must pass before merge.

## Preview visibility

Pull requests produce a downloadable build artifact retained for seven days.
The public GitHub Pages site is deployed only from `main`.

This repository is public, so its branches and pull requests are also public.
A truly private live branch preview requires a separate private repository or
an authenticated preview-hosting service.

## Required repository rule

After this policy change is merged, protect `main` in GitHub:

- require a pull request before merging;
- require one approval;
- require review from Code Owners;
- dismiss stale approvals when new commits are pushed;
- require the `Build Docusaurus` status check;
- require conversation resolution;
- block force pushes and branch deletion; and
- do not allow bypassing these requirements.

`@forgeonelab` is the repository code owner. GitHub does not allow pull request
authors to approve their own pull requests, so a pull request opened by
`@forgeonelab` requires another eligible reviewer.
