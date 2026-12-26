![A button and the relays it activates in a spacecraft](assets/cover.webp)

# follow-the-click

Does **Save** actually save? Give a coding agent one UI action and get a source-backed account of what happens, what the interface promises and what the next page load will read.

![Two Save handlers with different effects on reload](assets/example.svg)

[Read the skill](skills/follow-the-click/SKILL.md) · [Compare the examples](examples/README.md) · [Download](https://github.com/XRS0/follow-the-click/releases/latest)

## Try it on a small example

Open this repository in your agent and ask the following.

> Use follow-the-click on Save in examples/draft. The API rejected my edit. Why did the page say Saved, and what will I see after reload?

A good answer points to [the unconditional message](examples/draft/Editor.jsx), [the request that can reject](examples/draft/drafts.js) and [the separate read path](examples/draft/Page.jsx). It stops before making a claim about a server it cannot see.

Now compare [the theme picker](examples/theme/Preferences.jsx). It saves locally by design. The same browser reads the same key on reload.

## Good requests

- “Does Publish enqueue a job or wait for it to finish?”
- “Which store does this workspace switcher update? Where does the next page read it?”

For a visual redesign or a request to submit a live form, use a different workflow. This skill reads source only. It never starts the app or clicks a control.

## Install

Download the [v0.1.0 skill ZIP](https://github.com/XRS0/follow-the-click/releases/download/v0.1.0/follow-the-click-0.1.0.zip) and extract the folder into the skills directory supported by your agent. From a checkout, copy [skills/follow-the-click/](skills/follow-the-click/) instead. Keep the directory name and `SKILL.md` together.

With the [Skills CLI](https://github.com/vercel-labs/skills), you can also run

```sh
npx skills add XRS0/follow-the-click --skill follow-the-click
```

The skill is plain Markdown. It needs no scripts, credentials or network calls of its own. You can also open `SKILL.md` and provide its instructions directly to a model.

[Agent Skills format](https://agentskills.io/specification) · [MIT license](LICENSE)
