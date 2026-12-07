# 🧜‍♂️ Mermaid Studio

> **Editor & Visualizador Interativo em Tempo Real para Diagramas Mermaid.js** com suporte a temas, exportação de alta resolução (PNG/SVG), zoom/pan interativo e galeria de templates pronta para uso.

![Mermaid Studio Banner](https://img.shields.io/badge/Mermaid.js-v10.9-blue?style=for-the-badge&logo=mermaid)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)
![Zero Config](https://img.shields.io/badge/Build-Vanilla%20JS%20%2F%20HTML5%20%2F%20CSS3-orange?style=for-the-badge)

---

## ✨ Principais Funcionalidades

- ⚡ **Renderização ao Vivo Debounced**: Visualização instantânea em tempo real enquanto você digita.
- 🔍 **Motor Interativo de Pan & Zoom**:
  - Arraste livre pelo canvas com o mouse;
  - Zoom suave via Scroll / Botões (`+`, `-`);
  - Auto-ajuste inteligente à tela (*Fit Screen*);
  - Reset rápido para 100%.
- 🎨 **Galeria Completa de Templates Integrada**:
  - **Enterprise RAG + Guardrails LGPD & RBAC** (Template padrão)
  - **FinOps & Roteamento de LLMs**
  - **Sequência de Agentes + MCP, Máquina de Estados, C4 Architecture & ER**
  - **Estratégia 80/20 Oficina Mecânica**
  - **Fluxogramas de Decisão (Flowcharts)**
  - **Diagramas de Sequência (Sequence Diagrams)**
  - **Máquinas de Estados (State Diagrams)**
  - **Diagramas de Classes e Entidade-Relacionamento (ER)**
  - **Gráficos de Gantt, Mapas Mentais (Mindmaps) e Git Graphs**
  - **Diagramas de Arquitetura C4 e Jornadas do Usuário (User Journey)**
- 🌓 **Temas Dinâmicos**: *Dark (Padrão)*, *Forest*, *Neutral*, *Base* e *Light*.
- 🖼️ **Estilos de Fundo Customizáveis**: Grade de Pontos (*Dots*), Grade Linear (*Grid*), Escuro Puro e Branco.
- 💾 **Exportação Profissional**:
  - Download de **PNG em Alta Resolução (Retina 2x)** com fundo transparente ou sólido;
  - Download de **Vetor SVG Puro** pronto para Illustrator / Figma / Web;
  - Copiar código SVG para clipboard com 1 clique;
  - Copiar bloco Markdown (` ```mermaid `) formatado;
  - Compartilhamento via link com código embutido no URL hash.
- 🛡️ **Painel de Erro Amigável**: Tratamento de erros de sintaxe sem quebrar o canvas, apontando a linha e o motivo.
- 📱 **Design Responsivo & Glassmorphism**: Interface moderna, limpa e com divisórias redimensionáveis.

---

## 🚀 Como Executar Localmente

Como o projeto é construído com **tecnologia web nativa pura (Vanilla HTML, CSS & JavaScript)**, não é necessário compilar ou instalar dependências pesadas.

### Opção 1: Abrir diretamente no navegador
Basta dar dois cliques no arquivo `index.html` ou abrir no seu navegador preferido (Chrome, Edge, Firefox).

### Opção 2: Usar um servidor HTTP local simples
Se preferir rodar via Python ou Node:

```bash
# Via Python
python -m http.server 8080

# Ou via Node / npx
npx serve .
```

Acesse: `http://localhost:8080`

---

## ⌨️ Atalhos de Teclado Úteis

| Atalho | Ação |
| :--- | :--- |
| `Tab` | Indentação inteligente de 2 espaços no editor |
| `Ctrl + Enter` / `Cmd + Enter` | Forçar re-renderização imediata |
| `Ctrl + S` / `Cmd + S` | Exportar e baixar PNG |
| `Scroll do Mouse` | Zoom in / Zoom out centrado no cursor |
| `Arrastar Canvas` | Panorâmica (Pan) |

---

## 📄 Licença

Distribuído sob a licença **MIT**. Consulte `LICENSE` para mais detalhes.
