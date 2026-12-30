[![follow-the-click — A gloved hand presses a switch wired through a row of spacecraft relays](assets/cover.webp)](https://xrs0.github.io/follow-the-click/)

<h3 align="center">Does Save actually save?</h3>

<p align="center"><strong><a href="https://xrs0.github.io/follow-the-click/">Build a prompt</a></strong> &nbsp; · &nbsp; <a href="https://github.com/XRS0/follow-the-click/releases/download/v0.2.0/follow-the-click.html">Offline HTML</a> &nbsp; · &nbsp; <a href="#install">Install</a> &nbsp; · &nbsp; <a href="skills/follow-the-click/SKILL.md">Skill guide</a> &nbsp; · &nbsp; <a href="examples/queued.md">Worked case</a> &nbsp; · &nbsp; <a href="https://github.com/XRS0/follow-the-click/releases/tag/v0.2.0">v0.2.0</a></p>

Give a coding agent one control and the relevant source. Follow the event handler, the success message, the write and the next page load.

[![Switch between a lost draft, an export job and a theme preference, then copy a trace request.](assets/preview.gif)](https://xrs0.github.io/follow-the-click/)

Choose **Export** in the [prompt builder](https://xrs0.github.io/follow-the-click/). Do the source files prove the file is ready, or only that the queue accepted it? [Read the worked example](examples/queued.md).

Edit the fields and copy the prompt or save a Markdown file. Select **Include skill instructions** to use it in a fresh chat. The [builder](playground/) runs locally and makes no model calls.

<details>
<summary>Compare two Save handlers</summary>

![Two Save handlers with different effects on reload](assets/example.svg)

</details>

## Try it on a small example

Open this repository in your agent and ask the following.

> Use follow-the-click on Save in examples/draft. The API rejected my edit. Why did the page say Saved, and what will I see after reload?

A good answer points to [the unconditional message](examples/draft/Editor.jsx), [the request that can reject](examples/draft/drafts.js) and [the separate read path](examples/draft/Page.jsx). It stops before making a claim about a server it cannot see.

Now compare [the theme picker](examples/theme/Preferences.jsx). It saves locally by design. The same browser reads the same key on reload.

## Good requests

- “Does Publish enqueue a job or wait for it to finish?”
- “Which store does this workspace switcher update? Where does the next page read it?”

For a visual redesign or a request to submit a live form, use a different workflow. This skill reads source only. It never starts the app or clicks a control.

## Field guide

Follow a click through optimistic UI, rejected HTTP responses, asynchronous jobs and reloads. Compare two paths side by side when behavior depends on a flag or account.

- [Worked case](examples/queued.md) · [Decision rules](skills/follow-the-click/references/decisions.md) · [Output worksheet](skills/follow-the-click/assets/worksheet.md)
- [Review the skill with 5 cases](evals/README.md) covering both intended and unrelated requests.

## Install

Download the [v0.2.0 skill ZIP](https://github.com/XRS0/follow-the-click/releases/download/v0.2.0/follow-the-click-0.2.0.zip) and extract the folder into the skills directory supported by your agent. From a checkout, copy [skills/follow-the-click/](skills/follow-the-click/) instead. Keep the references and assets beside `SKILL.md`.

With the [Skills CLI](https://github.com/vercel-labs/skills), you can also run

```sh
npx skills add XRS0/follow-the-click --skill follow-the-click
```

The skill is plain Markdown. It needs no scripts, credentials or network calls of its own. You can also open `SKILL.md` and provide its instructions directly to a model.

[Agent Skills format](https://agentskills.io/specification) · [MIT license](LICENSE)
