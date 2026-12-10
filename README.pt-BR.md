[🇺🇸 English](README.md) · [🇧🇷 Português](README.pt-BR.md)

# 🧜‍♂️ Mermaid Studio

> **Editor & Visualizador Interativo em Tempo Real para Diagramas Mermaid.js** com renderização debounced ao vivo, canvas interativo de pan & zoom, 13 templates prontos de arquitetura e IA, temas dinâmicos, compartilhamento via URL hash e exportação de alta resolução (PNG/SVG) — sem necessidade de build.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-2ea44f?style=for-the-badge&logo=githubpages&logoColor=white)](https://gabrielpvcau.github.io/mermaid-studio/)
[![CI](https://img.shields.io/github/actions/workflow/status/GabrielPVCau/mermaid-studio/ci.yml?branch=main&style=for-the-badge&logo=githubactions&logoColor=white&label=CI)](https://github.com/GabrielPVCau/mermaid-studio/actions/workflows/ci.yml)
[![Mermaid.js](https://img.shields.io/badge/Mermaid.js-v10.9.1-ff3670?style=for-the-badge&logo=mermaid&logoColor=white)](https://mermaid.js.org/)
[![Vanilla JS](https://img.shields.io/badge/Build-Vanilla%20JS%20%2F%20HTML5%20%2F%20CSS3-f7df1e?style=for-the-badge&logo=javascript&logoColor=black)](#estrutura-do-projeto)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)

> **🚀 [Acesse a Live Demo no GitHub Pages →](https://gabrielpvcau.github.io/mermaid-studio/)**  
> Sem instalação — escreva, visualize e exporte diagramas diretamente no navegador.

---

## ✨ Principais Funcionalidades

- ⚡ **Renderização ao Vivo Debounced**: Visualização instantânea em tempo real enquanto você digita (debounce de 250 ms), com numeração de linhas sincronizada, contador de linhas/caracteres e formatador de indentação.
- 🔍 **Motor Interativo de Pan & Zoom**:
  - Arraste livre pelo canvas com o mouse;
  - Zoom suave centrado no cursor via Scroll / Botões (`+`, `-`) entre `15%` e `500%`;
  - Auto-ajuste inteligente à tela (*Fit Screen*), reset rápido para `100%` e modo Tela Cheia;
  - Divisória redimensionável (`20%`–`80%`) e editor recolhível.
- 🎨 **13 Templates Integrados Prontos para Uso**:
  - **Arquitetura de IA & Cloud**: Enterprise RAG + Guardrails LGPD & RBAC *(padrão)*, Distribuição de Custos AI FinOps
  - **Fluxogramas & Lógica**: Fluxograma de Roteamento de LLMs, Diagrama de Sequência (API + MCP Agent), Máquina de Estados (Pipeline de Agente)
  - **Arquitetura & Dados**: Diagrama de Classes, Entidade-Relacionamento (ER), Git Branching Flow, C4 Architecture Context
  - **Gestão & Visualização**: Gráfico de Gantt, Mapa Mental (Mindmap), Jornada do Usuário, Gráfico de Pizza (Roteamento de Consultas)
- 🌓 **Temas Dinâmicos & Fundos Customizáveis**:
  - 5 temas Mermaid: `dark` *(padrão)*, `default`, `forest`, `neutral` e `base`
  - 4 estilos de fundo no canvas: Grade de Pontos (`dots`), Grade Linear (`grid`), Escuro Puro (`dark`) e Claro (`light`)
- 💾 **Exportação Profissional & Compartilhamento**:
  - Download de **PNG em Alta Resolução (Retina 2x)** via HTML5 Canvas (`#FFFFFF` no fundo claro, `#0B0F17` nos modos escuros);
  - Download de **Vetor SVG Puro** com namespaces XML preservados para Figma, Illustrator e Web;
  - Cópia com 1 clique do código SVG, bloco Markdown (` ```mermaid `) formatado ou link compartilhável com código embutido no URL hash (`#code=` em Base64);
  - Persistência automática de código, tema e fundo via `localStorage`.
- 🛡️ **Painel de Erro Amigável**: Tratamento de erros de sintaxe sem quebrar o canvas, exibindo a mensagem de parsing e atualizando o indicador de status.

---

## 🏗️ Arquitetura & Fluxo

```mermaid
flowchart LR
    subgraph Input["Estado & Entrada"]
        HASH["URL #code= Base64"] --> INIT["DOMContentLoaded<br/>loadFromHash / localStorage"]
        TMPL["13 Templates Integrados"] --> EDITOR["Editor de Código<br/>(Debounce 250ms)"]
        INIT --> EDITOR
    end

    subgraph Engine["Renderização & Canvas (app.js)"]
        EDITOR --> MERMAID["mermaid.initialize()<br/>mermaid.render()"]
        MERMAID -->|Válido| VIEW["Viewport Interativo<br/>Pan · Zoom · Fit Screen"]
        MERMAID -->|Erro de Sintaxe| ERR["Banner de Erro &<br/>Indicador de Status"]
    end

    subgraph Output["Exportação & Compartilhamento"]
        VIEW --> SVG["XMLSerializer SVG"]
        SVG --> DL_SVG["Baixar .svg / Copiar SVG"]
        SVG --> CANVAS["HTML5 Canvas (Escala 2x)<br/>Baixar .png"]
        EDITOR --> SHARE["Copiar Markdown /<br/>Link #code="]
    end
```

---

## 📁 Estrutura do Projeto

| Arquivo | Função |
| :--- | :--- |
| [`index.html`](index.html) | Estrutura split-pane da interface, barra superior, seletor de templates, menu de exportação e carregamento do Mermaid.js v10.9.1 via CDN |
| [`app.js`](app.js) | Templates, estado e persistência em `localStorage`, renderização debounced, motor de pan/zoom e exportadores SVG/PNG/URL |
| [`index.css`](index.css) | Design system dark-first com glassmorphism, layout responsivo, padrões de grade e estilos de notificações |
| [`LICENSE`](LICENSE) | Licença MIT |

---

## 🚀 Como Executar Localmente

Como o projeto é construído com **tecnologia web nativa pura (Vanilla HTML, CSS & JavaScript)**, não é necessário compilar ou instalar dependências.

### Opção 1: Abrir diretamente no navegador
Basta abrir o arquivo [`index.html`](index.html) no seu navegador preferido (Chrome, Edge, Firefox) ou acessar diretamente a [Live Demo](https://gabrielpvcau.github.io/mermaid-studio/).

### Opção 2: Usar um servidor HTTP local simples
```bash
# Via Python
python -m http.server 8080

# Ou via Node.js / npx
npx serve .
```
Acesse: `http://localhost:8080`.

---

## ⌨️ Atalhos de Teclado Úteis

| Atalho | Ação |
| :--- | :--- |
| `Tab` | Indentação de 2 espaços no editor |
| `Ctrl + Enter` / `Cmd + Enter` | Forçar re-renderização imediata |
| `Ctrl + S` / `Cmd + S` | Exportar e baixar PNG em alta resolução |
| `Scroll do Mouse` | Zoom in / Zoom out centrado no cursor |
| `Arrastar Canvas` | Panorâmica (Pan) |

---

## 📄 Licença

Distribuído sob a licença **MIT**. Consulte [`LICENSE`](LICENSE) para mais detalhes.
