# An export that appears complete

## Request

> Does clicking Export in the reports screen mean my file is ready to download?

## Supplied evidence

```js
// Reports.js
async function exportReport(id) {
  const res = await fetch('/exports/' + id, { method: 'POST' })
  if (!res.ok) return notify('Export failed')
  const { jobId } = await res.json()
  notify('Ready to download')
  return jobId
}
// routes.js
async function createExport(id) {
  const jobId = await queue.enqueue({ report: id })
  return Response.json({ jobId }, { status: 202 })
}
// History.js
const loadFiles = id => fetch('/reports/' + id + '/files')
```

The supplied router maps POST /exports/:id to createExport. The Export control calls exportReport. There is no worker implementation in the supplied files.

## Expected finding

The available success path acknowledges a queued job. `Reports.js / exportReport` displays Ready to download after parsing the job ID. `routes.js / createExport` waits for enqueueing only. `History.js / loadFiles` reads a separate files endpoint.

On a non-success status, the handler reports failure. A network rejection or malformed success body can bypass both messages. The first overstatement is the success notification. To establish download readiness, inspect the worker and the files endpoint or a supplied terminal job status.
