# Two buttons named Save

These snippets are for reading. Each directory is the entire evidence available to the agent for that case. Both fixtures use synthetic data.

## Device preference

> In [theme](theme/Preferences.jsx), should saving the theme survive a reload in the same browser? The preference belongs on this device.

**Expected finding** — Yes, provided browser storage is available and the same origin retains its data. `Preferences.jsx / save` writes `editor.theme` to localStorage. The initializer in `Preferences` reads that key. The success label follows the write. If the call throws, the component reports unavailable storage. Cross-device synchronization is outside the stated requirement.

## Lost edit

> In [draft](draft/Editor.jsx), the editor says Saved even if the API rejects the update. Will a reload show my edit?

**Expected finding** — Saved can appear after a rejected request. The next page load reads an unrelated local value.

1. `Editor.jsx / save` awaits `drafts.js / writeDraft`. The PUT helper throws on an unsuccessful HTTP response.
2. `Editor.jsx / finally` sets Saved on both paths. This is the first divergence between the UI message and the request outcome. The rejection can still propagate.
3. `Page.jsx / Page` initializes from `draft.v1` in localStorage. No supplied code updates that key. Even a successful PUT would not change this read path by itself.

The service implementation is absent. This source establishes the UI behavior and the reload mismatch. It leaves server-side persistence unknown.
