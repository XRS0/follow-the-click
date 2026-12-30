# Decision rules for a click trace

## Which control is active?

When a label is rendered by a wrapper, start from the instance in the requested screen. Follow forwarded props, default button types, event delegation, feature gates and route-specific overrides. Check whether a conditional return prevents the handler from being reached. If a click and a form submit can both fire, treat them as separate candidate paths.

## What kind of success is this?

| Evidence | Claim supported | Next evidence to look for |
| --- | --- | --- |
| A setter changes the component | Current view updates | What initializes it after navigation? |
| Browser storage accepts a write | Same-origin local value | Read key, browser scope and failure handling |
| A fetch promise resolves | A response arrived | HTTP status, parsed business error and branch |
| A handler returns a job identifier | A job was accepted if the handler enqueues it | Worker, status reader, retry and failure state |
| A transaction commits | That path can store the change | Read query, identifier, scope and cache invalidation |

A handler that returns 202 may only indicate acceptance. Never infer a worker or its outcome from the status code alone. A success message inside a finally block can be shown on a rejected promise.

## Multiple writers and readers

Track the value immediately after the action, on navigation, and on a fresh page load. Compare the exact keys and scopes in the write and read paths. A different workspace ID is stronger evidence than a generic suspicion of stale caching. For optimistic updates, map the rollback target and any ordering guard for concurrent mutations.

When source ends at a generated client, name the method, request and missing implementation. Only claim facts supported by the reachable branch. If a repair is requested, state where the UI should change and what evidence would permit a stronger success message.
