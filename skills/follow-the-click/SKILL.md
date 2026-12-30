---
name: follow-the-click
description: Trace a named user action through application source to its actual effect. Use when a user asks whether a button really saves, submits, or performs an operation, or wants to locate a UI action that only appears to succeed.
---

# Follow the click

Start from a concrete label, screen and expectation. Identify similar controls in other routes or feature flags before choosing one. When several variants remain plausible, label the variants in the report.

Trace the smallest relevant chain. Read the control's actual props, delegated events or form action, the handler and any hook or store it calls. Continue through request construction, route handler and durable write only as far as the available code supports. Record short relative paths and symbols. In a framework with generated routes, state the mapping you used.

Answer three questions.

- What causes the interface to report success? Look for optimistic updates, unconditional toasts, early returns, ignored failures, resolved error responses, and queued work.
- What effect can the source establish? Distinguish component state, local persistence, a queued job, a request to another service, and a confirmed write path. A clipboard action, download or local preference can be complete without any server.
- What does the next read use? If the requirement is persistence across reloads, compare the write key, data source and scope to the reload path. Distinguish user, workspace and device scopes.

Stop at the first unavailable boundary. Static evidence can establish what a branch would do, but cannot establish that a request succeeded in production. Avoid calling a mock broken if the user is explicitly viewing a demo. Use only the source supplied or made available for this request. Do not start the app, invoke handlers, click controls, send requests or edit files while tracing.

## Response

Lead with the effect and the most important caveat. Show a short chain of relative file and symbol references. Identify where the UI claim and actual path first diverge, if anywhere. Flag the strongest missing evidence. If a repair was requested, describe a change scoped to that divergence.

A useful finding might read as follows.

> Save reports success immediately. In the offline branch, settings survive navigation but disappear on reload.
>
> `Prefs.tsx / Save` → `usePrefs.ts / submit` → `draftStore.ts / setDraft`. Reload reads `prefsAPI.ts / fetchPrefs`. The offline branch never queues the draft. This conclusion is based on the source only.

## Work modes

Choose **quick trace** for one direct path. Use **branch comparison** when the user describes success and failure, flags, offline behavior, account switching or two different instances of the same label. If no source is available, identify the smallest missing file or snippet that would anchor the trace. Do not invent a framework, endpoint or file name.

## Map the lifecycle

1. Anchor the exact control, route and actor. Note disabled states, form submission and handlers that can short-circuit the action.
2. Follow the arguments. Record identity, workspace, cache key and mutation target. Note mappings between a temporary ID and the final record.
3. Separate acknowledgement, persistence and visibility. Follow retries, response status checks and rollbacks until the evidence stops.
4. Trace the next read independently. For a reload, distinguish in-memory data from the request and its cache scope. For a queued operation, distinguish acceptance from worker completion.
5. For each relevant branch, give the earliest mismatch and a narrow counterexample. An implementation path is static evidence. Reserve claims of runtime behavior for observations explicitly supplied by the user.

When the case involves competing evidence, read [decision rules](references/decisions.md). Use [the worksheet](assets/worksheet.md) as a structure when a detailed answer is requested. Omit unused sections.
