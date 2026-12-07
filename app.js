/**
 * =========================================================
 * Mermaid Studio - Application Logic
 * =========================================================
 */

// Diagram Templates
const TEMPLATES = {
  'rag-architecture': `flowchart LR
    U["User / Client<br/>(RBAC Role)"] --> API["FastAPI Gateway<br/>POST /api/query"]
    API --> G1["1. LGPD Guardrails<br/>PII Masking + Anti-Injection"]
    G1 --> RBAC["2. Policy Engine<br/>Least-Privilege Scope"]
    RBAC --> RAG["3a. Vector RAG<br/>Sanitized Chunks"]
    RBAC --> SQL["3b. Read-Only SQL<br/>Allowlisted Tables"]
    RAG --> LLM["4. LLM Synthesis<br/>Azure OpenAI / Bedrock"]
    SQL --> LLM
    LLM --> EVAL["5. FinOps & Evals<br/>Groundedness · Latency · Cost"]
    EVAL --> API

    style API fill:#0284c7,stroke:#38bdf8,stroke-width:2px,color:#fff
    style G1 fill:#059669,stroke:#34d399,stroke-width:2px,color:#fff
    style LLM fill:#7c3aed,stroke:#a78bfa,stroke-width:2px,color:#fff
    style EVAL fill:#d97706,stroke:#fbbf24,stroke-width:2px,color:#fff`,

  'ai-cost-split': `pie title "Enterprise AI Cost Distribution (FinOps)"
    "LLM Inference Tokens" : 45
    "Vector DB & Storage" : 25
    "Compute & API Gateway" : 20
    "Observability & Evals" : 10`,

  'flowchart-decision': `flowchart TD
    Start([Incoming Request]) --> Cache{Semantic Cache Hit?}
    Cache -- Yes --> Fast["Return Cached Response<br/><i>~20ms · $0 token cost</i>"]
    Cache -- No --> Guard{PII / Injection Check}
    Guard -- Blocked --> Audit["Log Security Event & Reject"]
    Guard -- Safe --> Route{Complexity Router}
    Route -- Simple --> Mini["Small / Fast Model"]
    Route -- Complex --> Frontier["Reasoning Model + RAG"]
    Mini --> Done([Response + Telemetry])
    Frontier --> Done
    Fast --> Done

    style Fast fill:#059669,stroke:#34d399,color:#fff
    style Audit fill:#dc2626,stroke:#f87171,color:#fff`,

  'sequence-auth': `sequenceDiagram
    autonumber
    actor User as Client App
    participant GW as API Gateway
    participant Auth as OAuth2 / OIDC
    participant Agent as AI Agent Service
    participant MCP as MCP Tool Server

    User->>GW: POST /v1/chat (Bearer JWT)
    GW->>Auth: Validate Token & RBAC Claims
    Auth-->>GW: 200 OK (Role: analyst)
    GW->>Agent: Forward Sanitized Prompt
    Agent->>MCP: Invoke Tool (query_metrics)
    MCP-->>Agent: Structured JSON Result
    Agent-->>GW: Grounded Answer + Citations
    GW-->>User: 200 OK (Streamed Response)`,

  'state-machine': `stateDiagram-v2
    [*] --> Queued
    Queued --> GuardrailsCheck : Validate Input
    GuardrailsCheck --> Rejected : Policy Violation
    GuardrailsCheck --> Retrieving : Sanitized
    Retrieving --> Generating : Context Ready
    Generating --> Evaluating : Draft Complete
    Evaluating --> Delivered : Pass Groundedness
    Evaluating --> Fallback : Low Confidence
    Fallback --> Delivered
    Delivered --> [*]
    Rejected --> [*]`,

  'class-diagram': `classDiagram
    class AgentOrchestrator {
      +String modelName
      +Float maxTokenBudget
      +run(prompt, role)
      +evaluate(response)
    }
    class GuardrailPolicy {
      +Boolean maskPII
      +List~String~ blockedPatterns
      +sanitize(text)
    }
    class MCPConnector {
      +String serverUri
      +listTools()
      +callTool(name, args)
    }
    class AuditLog {
      +String traceId
      +Float latencyMs
      +Float costUsd
      +persist()
    }

    AgentOrchestrator "1" --> "1" GuardrailPolicy : enforces
    AgentOrchestrator "1" --> "*" MCPConnector : invokes
    AgentOrchestrator "1" --> "*" AuditLog : records`,

  'er-diagram': `erDiagram
    TENANT ||--o{ USER_ACCOUNT : has
    USER_ACCOUNT ||--o{ AGENT_SESSION : starts
    AGENT_SESSION ||--|{ MESSAGE_TRACE : contains
    MESSAGE_TRACE ||--o{ TOOL_CALL : triggers

    TENANT {
        uuid id PK
        string name
        string plan_tier
    }
    USER_ACCOUNT {
        uuid id PK
        uuid tenant_id FK
        string role
    }
    AGENT_SESSION {
        uuid id PK
        uuid user_id FK
        timestamp created_at
    }
    MESSAGE_TRACE {
        uuid id PK
        uuid session_id FK
        int tokens_used
        float cost_usd
    }
    TOOL_CALL {
        uuid id PK
        uuid trace_id FK
        string tool_name
        int latency_ms
    }`,

  'gantt-chart': `gantt
    title AI Platform Rollout Roadmap
    dateFormat  YYYY-MM-DD
    section Phase 1: Foundations
    Guardrails & RBAC Policy      :done,    p1, 2026-01-05, 10d
    RAG Pipeline & Eval Dataset   :done,    p2, after p1, 14d
    section Phase 2: Production
    MCP Connectors & APIs         :active,  p3, after p2, 12d
    FinOps Dashboard & Alerts     :         p4, after p3, 8d
    section Phase 3: Rollout
    Canary Release & Monitoring   :         p5, after p4, 7d`,

  'mindmap': `mindmap
  root((Enterprise AI Architecture))
    Data & Retrieval
      Hybrid RAG
      SQL Copilot
      Chunking & Embeddings
    Agents & Automation
      LangGraph Workflows
      MCP Tool Servers
      Copilot Studio & Power Automate
    Governance & FinOps
      LGPD PII Masking
      Least-Privilege RBAC
      Token Cost & Latency Evals`,

  'git-graph': `gitGraph
    commit id: "init: project setup"
    branch feat/rag-guardrails
    checkout feat/rag-guardrails
    commit id: "feat: pii masking & rbac"
    commit id: "test: evals suite"
    checkout main
    merge feat/rag-guardrails id: "merge: rag-guardrails"
    branch feat/mcp-tools
    checkout feat/mcp-tools
    commit id: "feat: mcp connector"
    checkout main
    merge feat/mcp-tools id: "release: v1.0.0"`,

  'c4-context': `C4Context
    title System Context — Enterprise AI Assistant

    Person(user, "Business User", "Queries corporate data via Teams or Web.")
    System(ai, "AI Orchestration Platform", "Handles RAG, SQL Copilot, Guardrails and FinOps Evals.")
    System_Ext(azure, "Azure OpenAI / AI Foundry", "Managed LLM inference endpoint.")
    System_Ext(db, "Enterprise Data Lakehouse", "Databricks & PostgreSQL analytical tables.")

    Rel(user, ai, "Sends natural language queries")
    Rel(ai, azure, "Invokes sanitized LLM prompts")
    Rel(ai, db, "Executes read-only RBAC-scoped SQL")`,

  'user-journey': `journey
    title Production AI Deployment Lifecycle
    section 1. Discovery
      Map Business Bottleneck: 5: Engineer, Stakeholder
      Define Success Metrics & Evals: 5: Engineer
    section 2. Build & Harden
      Implement RAG + Guardrails: 4: Engineer
      Run Automated Eval Suite: 5: Engineer, CI
    section 3. Production
      Deploy via Docker & CI/CD: 5: Engineer
      Monitor Cost & Latency: 5: Engineer`,

  'pie-market': `pie title "Query Routing Breakdown"
    "Cached / Deterministic" : 40
    "Fast Small Model" : 35
    "Frontier Reasoning Model" : 20
    "Blocked by Guardrails" : 5`
};

// Application State
const state = {
  code: localStorage.getItem('mermaid_studio_code') || TEMPLATES['rag-architecture'],
  theme: localStorage.getItem('mermaid_studio_theme') || 'dark',
  bg: localStorage.getItem('mermaid_studio_bg') || 'dots',
  zoom: 1,
  panX: 0,
  panY: 0,
  isDragging: false,
  dragStartX: 0,
  dragStartY: 0,
  renderTimeout: null,
  isEditorCollapsed: false
};

// DOM Elements
const elements = {
  editor: document.getElementById('mermaidEditor'),
  lineNumbers: document.getElementById('lineNumbers'),
  renderOutput: document.getElementById('mermaidRenderOutput'),
  panContainer: document.getElementById('panContainer'),
  canvasViewport: document.getElementById('canvasViewport'),
  templateSelect: document.getElementById('templateSelect'),
  themeSelect: document.getElementById('mermaidThemeSelect'),
  errorBanner: document.getElementById('errorBanner'),
  errorMessage: document.getElementById('errorMessage'),
  btnCloseError: document.getElementById('btnCloseError'),
  statusMessage: document.getElementById('statusMessage'),
  statusDot: document.querySelector('.status-dot'),
  statsInfo: document.getElementById('statsInfo'),
  zoomText: document.getElementById('zoomLevelText'),
  btnZoomIn: document.getElementById('btnZoomIn'),
  btnZoomOut: document.getElementById('btnZoomOut'),
  btnResetZoom: document.getElementById('btnResetZoom'),
  btnFitScreen: document.getElementById('btnFitScreen'),
  btnFullscreen: document.getElementById('btnFullscreen'),
  btnExportDropdown: document.getElementById('exportDropdownBtn'),
  exportMenu: document.getElementById('exportMenu'),
  btnExportPng: document.getElementById('btnExportPng'),
  btnExportSvg: document.getElementById('btnExportSvg'),
  btnCopySvg: document.getElementById('btnCopySvg'),
  btnCopyMarkdown: document.getElementById('btnCopyMarkdown'),
  btnShareUrl: document.getElementById('btnShareUrl'),
  btnFormatCode: document.getElementById('btnFormatCode'),
  btnClearCode: document.getElementById('btnClearCode'),
  btnToggleEditor: document.getElementById('btnToggleEditor'),
  editorPane: document.getElementById('editorPane'),
  previewPane: document.getElementById('previewPane'),
  dragResizer: document.getElementById('dragResizer'),
  toast: document.getElementById('toastNotification'),
  toastMessage: document.getElementById('toastMessage')
};

// Initialize Mermaid.js
function initMermaid() {
  mermaid.initialize({
    startOnLoad: false,
    theme: state.theme,
    securityLevel: 'loose',
    fontFamily: 'Inter, sans-serif',
    flowchart: { curve: 'basis', htmlLabels: true },
    themeVariables: state.theme === 'dark' ? {
      darkMode: true,
      background: 'transparent',
      primaryColor: '#1E293B',
      primaryTextColor: '#F8FAFC',
      primaryBorderColor: '#3B82F6',
      lineColor: '#60A5FA',
      secondaryColor: '#0F172A',
      tertiaryColor: '#1E1B4B'
    } : {}
  });
}

// Render Diagram
let renderCounter = 0;
async function renderDiagram() {
  // Clean up any leftover error SVGs from body
  document.querySelectorAll('[id^="dmermaid-svg-"]').forEach(el => el.remove());

  const code = elements.editor.value.trim();
  if (!code) {
    elements.renderOutput.innerHTML = '<div style="color: #64748b; text-align: center; padding: 2rem;">Digite ou selecione um código Mermaid para visualizar...</div>';
    hideError();
    updateStatusBar(true, 'Editor vazio');
    return;
  }

  try {
    renderCounter++;
    const id = `mermaid-svg-${renderCounter}`;
    
    // Test parsing and render
    const { svg } = await mermaid.render(id, code);
    
    elements.renderOutput.innerHTML = svg;
    hideError();
    updateStatusBar(true, 'Renderizado com sucesso');
    
    // Auto fit if first render
    if (state.zoom === 1 && state.panX === 0 && state.panY === 0) {
      setTimeout(fitToScreen, 50);
    }
  } catch (err) {
    console.error('Mermaid render error:', err);
    showError(err.message || 'Erro de sintaxe no diagrama');
    updateStatusBar(false, 'Erro de Sintaxe');
  }
}

// Debounced Live Render
function queueRender() {
  clearTimeout(state.renderTimeout);
  state.renderTimeout = setTimeout(() => {
    localStorage.setItem('mermaid_studio_code', elements.editor.value);
    renderDiagram();
    updateLineNumbers();
    updateStats();
  }, 250);
}

// Line Numbers & Stats
function updateLineNumbers() {
  const lines = elements.editor.value.split('\n').length;
  let html = '';
  for (let i = 1; i <= lines; i++) {
    html += `<div>${i}</div>`;
  }
  elements.lineNumbers.innerHTML = html;
}

function updateStats() {
  const code = elements.editor.value;
  const lines = code.split('\n').length;
  const chars = code.length;
  elements.statsInfo.textContent = `Linhas: ${lines} | Caracteres: ${chars}`;
}

// Error Management
function showError(msg) {
  // Clean error string
  const cleanMsg = msg.replace(/^Error: /i, '').replace(/Parse error on line \d+:/i, match => match);
  elements.errorMessage.textContent = cleanMsg;
  elements.errorBanner.style.display = 'flex';
}

function hideError() {
  elements.errorBanner.style.display = 'none';
}

function updateStatusBar(isOnline, text) {
  elements.statusMessage.textContent = text;
  elements.statusDot.className = `status-dot ${isOnline ? 'online' : 'error'}`;
}

// Pan & Zoom Engine
function updateTransform() {
  elements.panContainer.style.transform = `translate(${state.panX}px, ${state.panY}px) scale(${state.zoom})`;
  elements.zoomText.textContent = `${Math.round(state.zoom * 100)}%`;
}

function zoom(delta, originX = null, originY = null) {
  const prevZoom = state.zoom;
  let nextZoom = prevZoom * delta;
  
  // Clamping zoom range
  nextZoom = Math.min(Math.max(nextZoom, 0.15), 5.0);
  
  if (originX !== null && originY !== null) {
    const rect = elements.canvasViewport.getBoundingClientRect();
    const mouseX = originX - rect.left;
    const mouseY = originY - rect.top;
    
    state.panX -= (mouseX - state.panX) * (nextZoom / prevZoom - 1);
    state.panY -= (mouseY - state.panY) * (nextZoom / prevZoom - 1);
  }
  
  state.zoom = nextZoom;
  updateTransform();
}

function resetZoom() {
  state.zoom = 1;
  state.panX = 0;
  state.panY = 0;
  updateTransform();
  showToast('Zoom e posição resetados');
}

function fitToScreen() {
  const svg = elements.renderOutput.querySelector('svg');
  if (!svg) return;
  
  const viewport = elements.canvasViewport.getBoundingClientRect();
  const svgRect = svg.getBoundingClientRect();
  
  if (svgRect.width === 0 || svgRect.height === 0) return;
  
  // Current unscaled dimensions
  const unscaledWidth = svgRect.width / state.zoom;
  const unscaledHeight = svgRect.height / state.zoom;
  
  const padding = 60;
  const scaleX = (viewport.width - padding) / unscaledWidth;
  const scaleY = (viewport.height - padding) / unscaledHeight;
  
  state.zoom = Math.min(Math.max(Math.min(scaleX, scaleY), 0.2), 1.05);
  
  // Center diagram in viewport (assuming top-left alignment on container)
  state.panX = (viewport.width - unscaledWidth * state.zoom) / 2;
  state.panY = (viewport.height - unscaledHeight * state.zoom) / 2;
  
  updateTransform();
  showToast('Diagrama ajustado à tela');
}

// Toast Notifications
let toastTimeout;
function showToast(msg) {
  elements.toastMessage.textContent = msg;
  elements.toast.style.display = 'flex';
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    elements.toast.style.display = 'none';
  }, 2500);
}

// Export Functions
function exportSvg() {
  const svg = elements.renderOutput.querySelector('svg');
  if (!svg) {
    showToast('Nenhum diagrama renderizado para exportar!');
    return;
  }
  
  const serializer = new XMLSerializer();
  let source = serializer.serializeToString(svg);
  
  // Add namespaces if missing
  if (!source.match(/^<svg[^>]+xmlns="http\:\/\/www\.w3\.org\/2000\/svg"/)) {
    source = source.replace(/^<svg/, '<svg xmlns="http://www.w3.org/2000/svg"');
  }
  if (!source.match(/^<svg[^>]+xmlns:xlink="http\:\/\/www\.w3\.org\/1999\/xlink"/)) {
    source = source.replace(/^<svg/, '<svg xmlns:xlink="http://www.w3.org/1999/xlink"');
  }
  
  const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `diagrama-mermaid-${Date.now()}.svg`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast('Vetor SVG baixado com sucesso!');
}

function exportPng() {
  const svg = elements.renderOutput.querySelector('svg');
  if (!svg) {
    showToast('Nenhum diagrama renderizado!');
    return;
  }

  const svgRect = svg.getBoundingClientRect();
  const unscaledWidth = svgRect.width / state.zoom;
  const unscaledHeight = svgRect.height / state.zoom;

  const serializer = new XMLSerializer();
  const svgString = serializer.serializeToString(svg);
  const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
  const URLObj = window.URL || window.webkitURL || window;
  const blobURL = URLObj.createObjectURL(svgBlob);

  const image = new Image();
  image.onload = function () {
    const scale = 2; // High Resolution Retina Scale
    const canvas = document.createElement('canvas');
    canvas.width = unscaledWidth * scale;
    canvas.height = unscaledHeight * scale;
    const context = canvas.getContext('2d');
    
    // Background fill
    if (state.bg === 'light') {
      context.fillStyle = '#FFFFFF';
    } else {
      context.fillStyle = '#0B0F17';
    }
    context.fillRect(0, 0, canvas.width, canvas.height);
    
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    
    const pngURL = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = pngURL;
    a.download = `diagrama-mermaid-${Date.now()}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URLObj.revokeObjectURL(blobURL);
    showToast('PNG de alta resolução baixado!');
  };
  image.src = blobURL;
}

function copySvgCode() {
  const svg = elements.renderOutput.querySelector('svg');
  if (!svg) return;
  const serializer = new XMLSerializer();
  const source = serializer.serializeToString(svg);
  navigator.clipboard.writeText(source).then(() => {
    showToast('Código SVG copiado para a área de transferência!');
  });
}

function copyMarkdown() {
  const code = elements.editor.value.trim();
  const md = `\`\`\`mermaid\n${code}\n\`\`\``;
  navigator.clipboard.writeText(md).then(() => {
    showToast('Bloco Markdown copiado!');
  });
}

function shareUrl() {
  const code = elements.editor.value.trim();
  const base64 = btoa(unescape(encodeURIComponent(code)));
  const url = `${window.location.origin}${window.location.pathname}#code=${base64}`;
  navigator.clipboard.writeText(url).then(() => {
    showToast('Link compartilhável copiado para a área de transferência!');
  });
}

// Load URL Hash if present
function loadFromHash() {
  if (window.location.hash && window.location.hash.startsWith('#code=')) {
    try {
      const base64 = window.location.hash.substring(6);
      const code = decodeURIComponent(escape(atob(base64)));
      if (code) {
        state.code = code;
      }
    } catch (e) {
      console.warn('Failed to parse URL hash code:', e);
    }
  }
}

// Format Code Helper
function formatCode() {
  const raw = elements.editor.value;
  const lines = raw.split('\n');
  let indent = 0;
  const formatted = lines.map(line => {
    const trimmed = line.trim();
    if (!trimmed) return '';
    
    if (trimmed.endsWith('{') || trimmed.endsWith('[') || trimmed.startsWith('subgraph')) {
      const current = '  '.repeat(indent) + trimmed;
      indent++;
      return current;
    } else if (trimmed === 'end' || trimmed === '}' || trimmed === ']') {
      indent = Math.max(0, indent - 1);
      return '  '.repeat(indent) + trimmed;
    }
    return '  '.repeat(indent) + trimmed;
  }).join('\n');
  
  elements.editor.value = formatted;
  queueRender();
  showToast('Código formatado!');
}

// Setup Event Listeners
function setupEvents() {
  // Editor input & key shortcuts
  elements.editor.addEventListener('input', queueRender);
  elements.editor.addEventListener('scroll', () => {
    elements.lineNumbers.scrollTop = elements.editor.scrollTop;
  });
  
  // Tab key indent support in textarea
  elements.editor.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = elements.editor.selectionStart;
      const end = elements.editor.selectionEnd;
      elements.editor.value = elements.editor.value.substring(0, start) + '  ' + elements.editor.value.substring(end);
      elements.editor.selectionStart = elements.editor.selectionEnd = start + 2;
      queueRender();
    } else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      renderDiagram();
    } else if ((e.ctrlKey || e.metaKey) && e.key === 's') {
      e.preventDefault();
      exportPng();
    }
  });

  // Template select
  elements.templateSelect.addEventListener('change', (e) => {
    const key = e.target.value;
    if (TEMPLATES[key]) {
      elements.editor.value = TEMPLATES[key];
      queueRender();
      setTimeout(fitToScreen, 100);
      showToast(`Exemplo carregado: ${e.target.selectedOptions[0].text}`);
    }
  });

  // Theme select
  elements.themeSelect.value = state.theme;
  elements.themeSelect.addEventListener('change', (e) => {
    state.theme = e.target.value;
    localStorage.setItem('mermaid_studio_theme', state.theme);
    initMermaid();
    renderDiagram();
    showToast(`Tema alterado para: ${e.target.options[e.target.selectedIndex].text}`);
  });

  // Background selector
  document.querySelectorAll('.bg-btn').forEach(btn => {
    if (btn.dataset.bg === state.bg) btn.classList.add('active');
    else btn.classList.remove('active');
    
    btn.addEventListener('click', () => {
      document.querySelectorAll('.bg-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.bg = btn.dataset.bg;
      localStorage.setItem('mermaid_studio_bg', state.bg);
      elements.canvasViewport.className = `canvas-viewport bg-${state.bg}`;
    });
  });
  elements.canvasViewport.className = `canvas-viewport bg-${state.bg}`;

  // Canvas Pan (Mouse Drag)
  elements.canvasViewport.addEventListener('mousedown', (e) => {
    if (e.button !== 0) return; // Left click only
    state.isDragging = true;
    state.dragStartX = e.clientX - state.panX;
    state.dragStartY = e.clientY - state.panY;
  });

  window.addEventListener('mousemove', (e) => {
    if (!state.isDragging) return;
    state.panX = e.clientX - state.dragStartX;
    state.panY = e.clientY - state.dragStartY;
    updateTransform();
  });

  window.addEventListener('mouseup', () => {
    state.isDragging = false;
  });

  // Canvas Zoom (Mouse Wheel)
  elements.canvasViewport.addEventListener('wheel', (e) => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.15 : 0.85;
    zoom(factor, e.clientX, e.clientY);
  }, { passive: false });

  // Zoom Buttons
  elements.btnZoomIn.addEventListener('click', () => zoom(1.2));
  elements.btnZoomOut.addEventListener('click', () => zoom(0.8));
  elements.btnResetZoom.addEventListener('click', resetZoom);
  elements.btnFitScreen.addEventListener('click', fitToScreen);

  // Fullscreen
  elements.btnFullscreen.addEventListener('click', () => {
    document.body.classList.toggle('fullscreen-mode');
    setTimeout(fitToScreen, 100);
  });

  // Export Dropdown Toggle
  elements.btnExportDropdown.addEventListener('click', (e) => {
    e.stopPropagation();
    elements.exportMenu.classList.toggle('show');
  });

  window.addEventListener('click', () => {
    elements.exportMenu.classList.remove('show');
  });

  // Export actions
  elements.btnExportPng.addEventListener('click', exportPng);
  elements.btnExportSvg.addEventListener('click', exportSvg);
  elements.btnCopySvg.addEventListener('click', copySvgCode);
  elements.btnCopyMarkdown.addEventListener('click', copyMarkdown);
  elements.btnShareUrl.addEventListener('click', shareUrl);

  // Code actions
  elements.btnFormatCode.addEventListener('click', formatCode);
  elements.btnClearCode.addEventListener('click', () => {
    if (confirm('Deseja limpar todo o código do editor?')) {
      elements.editor.value = '';
      queueRender();
    }
  });

  // Error banner close
  elements.btnCloseError.addEventListener('click', hideError);

  // Collapse / Toggle Editor Pane
  elements.btnToggleEditor.addEventListener('click', () => {
    state.isEditorCollapsed = !state.isEditorCollapsed;
    if (state.isEditorCollapsed) {
      elements.editorPane.style.display = 'none';
      elements.dragResizer.style.display = 'none';
    } else {
      elements.editorPane.style.display = 'flex';
      elements.dragResizer.style.display = 'block';
    }
    setTimeout(fitToScreen, 100);
  });

  // Drag Resizer
  let isResizing = false;
  elements.dragResizer.addEventListener('mousedown', (e) => {
    isResizing = true;
    elements.dragResizer.classList.add('dragging');
    document.body.style.cursor = 'col-resize';
  });

  window.addEventListener('mousemove', (e) => {
    if (!isResizing) return;
    const containerWidth = document.getElementById('appWorkspace').getBoundingClientRect().width;
    const newWidth = (e.clientX / containerWidth) * 100;
    if (newWidth > 20 && newWidth < 80) {
      elements.editorPane.style.width = `${newWidth}%`;
    }
  });

  window.addEventListener('mouseup', () => {
    if (isResizing) {
      isResizing = false;
      elements.dragResizer.classList.remove('dragging');
      document.body.style.cursor = 'default';
      fitToScreen();
    }
  });
}

// App Initialization
document.addEventListener('DOMContentLoaded', () => {
  loadFromHash();
  elements.editor.value = state.code;
  initMermaid();
  setupEvents();
  updateLineNumbers();
  updateStats();
  renderDiagram();
});
