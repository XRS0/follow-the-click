'use strict'
const $ = id => document.getElementById(id)
function node(tag, text, cls='') {
  const part = document.createElement(tag)
  part.className = cls
  if (text !== undefined) part.textContent = text
  return part
}
function row(title, value) {
  const line = node('div', undefined, 'row')
  line.append(node('h3', title), node('span', value, 'meta mono'))
  return line
}
function segment(id, labels, choose) {
  const buttons = labels.map((label, index) => {
    const b = node('button',label)
    b.onclick = () => { mark(index); choose(index) }
    $(id).append(b)
    return b
  })
  function mark(index) {
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed', String(i===index)))
  }
  mark(0)
  return mark
}
function copyAction(button, read) {
  let timer
  const label = button.textContent
  button.onclick = async () => {
    const text = read()
    if (!text) return
    try {
      await navigator.clipboard.writeText(text)
      button.textContent = 'Copied'
    } catch {
      const field = node('textarea')
      field.value = text
      field.readOnly = true
      field.setAttribute('aria-label','Select and copy')
      button.closest('section').append(field)
      field.focus()
      field.select()
      field.onblur = () => field.remove()
      button.textContent = 'Select text'
    }
    clearTimeout(timer)
    timer = setTimeout(()=>button.textContent=label,1700)
  }
}
if(matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) {
  for (const el of document.querySelectorAll('.glass')) {
    el.addEventListener('pointermove', e => {
      const rect=el.getBoundingClientRect()
      el.style.setProperty('--x',e.clientX-rect.left+'px')
      el.style.setProperty('--y',e.clientY-rect.top+'px')
    })
  }
}

const config = {
  "name": "follow-the-click",
  "repo": "https://github.com/XRS0/follow-the-click",
  "guide": "# Follow the click\n\nStart from a concrete label, screen and expectation. Identify similar controls in other routes or feature flags before choosing one. When several variants remain plausible, label the variants in the report.\n\nTrace the smallest relevant chain. Read the control's actual props, delegated events or form action, the handler and any hook or store it calls. Continue through request construction, route handler and durable write only as far as the available code supports. Record short relative paths and symbols. In a framework with generated routes, state the mapping you used.\n\nAnswer three questions.\n\n- What causes the interface to report success? Look for optimistic updates, unconditional toasts, early returns, ignored failures, resolved error responses, and queued work.\n- What effect can the source establish? Distinguish component state, local persistence, a queued job, a request to another service, and a confirmed write path. A clipboard action, download or local preference can be complete without any server.\n- What does the next read use? If the requirement is persistence across reloads, compare the write key, data source and scope to the reload path. Distinguish user, workspace and device scopes.\n\nStop at the first unavailable boundary. Static evidence can establish what a branch would do, but cannot establish that a request succeeded in production. Avoid calling a mock broken if the user is explicitly viewing a demo. Use only the source supplied or made available for this request. Do not start the app, invoke handlers, click controls, send requests or edit files while tracing.\n\n## Response\n\nLead with the effect and the most important caveat. Show a short chain of relative file and symbol references. Identify where the UI claim and actual path first diverge, if anywhere. Flag the strongest missing evidence. If a repair was requested, describe a change scoped to that divergence.\n\nA useful finding might read as follows.\n\n> Save reports success immediately. In the offline branch, settings survive navigation but disappear on reload.\n>\n> `Prefs.tsx / Save` → `usePrefs.ts / submit` → `draftStore.ts / setDraft`. Reload reads `prefsAPI.ts / fetchPrefs`. The offline branch never queues the draft. This conclusion is based on the source only.\n\n## Work modes\n\nChoose **quick trace** for one direct path. Use **branch comparison** when the user describes success and failure, flags, offline behavior, account switching or two different instances of the same label. If no source is available, identify the smallest missing file or snippet that would anchor the trace. Do not invent a framework, endpoint or file name.\n\n## Map the lifecycle\n\n1. Anchor the exact control, route and actor. Note disabled states, form submission and handlers that can short-circuit the action.\n2. Follow the arguments. Record identity, workspace, cache key and mutation target. Note mappings between a temporary ID and the final record.\n3. Separate acknowledgement, persistence and visibility. Follow retries, response status checks and rollbacks until the evidence stops.\n4. Trace the next read independently. For a reload, distinguish in-memory data from the request and its cache scope. For a queued operation, distinguish acceptance from worker completion.\n5. For each relevant branch, give the earliest mismatch and a narrow counterexample. An implementation path is static evidence. Reserve claims of runtime behavior for observations explicitly supplied by the user.",
  "labels": [
    "Control and screen",
    "What happened",
    "Question for the agent"
  ],
  "instruction": "Trace this control in the available source. Give a short verdict, the path through named symbols and the first mismatch. Stop at missing evidence. Read only.",
  "examples": [
    [
      "Lost draft",
      "Save · Draft editor",
      "Saved appears even when the update fails. On reload, the old draft returns. See examples/draft in this repository.",
      "Compare accepted and rejected writes. What does reload read?",
      "draft/"
    ],
    [
      "Export",
      "Export · Reports",
      "The handler gets a job ID and says “Ready to download”. The source excerpts are in examples/queued.md.",
      "Does the response prove that the file is ready? Where does the evidence end?",
      "queued.md"
    ],
    [
      "Theme",
      "Save · Appearance",
      "This is a device preference. The page writes editor.theme to localStorage. See examples/theme.",
      "Should it survive a reload on the same origin? Include the storage error path.",
      "theme/"
    ]
  ]
}
const fields = ['topic', 'facts', 'goal'].map($)
const drafts = config.examples.map(example => example.slice(1,4))
let current = 0

function render() {
  const values = fields.map(field => field.value)
  drafts[current] = values
  const lines = values.map((value, i) => value.trim() && '## ' + config.labels[i] + '\n' + value.trim())
  const include = $('include').checked
  const text = lines.some(Boolean) ? [
    'Use ' + config.name + '. ' + config.instruction,
    ...lines, include && '## Skill instructions\n\n' + config.guide
  ].filter(Boolean).join('\n\n') : ''
  $('prompt').textContent = text || 'Enter a scenario to begin.'
  $('size').textContent = text ? Array.from(text).length.toLocaleString('en') + ' chars' : ''
  $('hint').textContent = !text ? 'Choose a scenario or enter your own details.' : include ?
    'The core instructions are included. Attach any files mentioned in the prompt.' :
    'Paste into an agent with the skill installed. Include the instructions for a standalone chat.'
  $('copy').disabled = $('save').disabled = !text
}

function loadScenario(i) {
  current = i
  fields.forEach((field, j) => { field.value = drafts[i][j] })
  const file = config.examples[i][4]
  const link = file.endsWith('/') ? '/tree/main/examples/' : '/blob/main/examples/'
  $('example').href = config.repo + link + file
  $('example').textContent = config.examples[i][0] + ' example ↗'
  render()
  $('prompt').scrollTop = 0
}

segment('choices', config.examples.map(item => item[0]), loadScenario)
fields.forEach(field => field.addEventListener('input',render))
$('include').onchange = render
$('clear').onclick = () => {
  fields.forEach(field => { field.value = '' })
  render()
  fields[0].focus()
}
$('reset').onclick = () => {
  drafts[current] = config.examples[current].slice(1,4)
  $('include').checked = false
  loadScenario(current)
}
copyAction($('copy'), () => $('prompt').textContent)
$('save').onclick = () => {
  const blob = new Blob([$('prompt').textContent+'\n'], {type:'text/markdown;charset=utf-8'})
  const link = document.createElement('a')
  link.download = config.name + '-prompt.md'
  link.href = URL.createObjectURL(blob)
  document.body.append(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(link.href), 5000)
}
loadScenario(0)
