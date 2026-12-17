# 🏎️ Porsche Executive Sales Dashboard

![HTML5](https://img.shields.io/badge/Frontend-HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/Styling-CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/Logic-JavaScript%20(ES6%2B)-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Chart.js](https://img.shields.io/badge/Charts-Chart.js-FF6384?style=for-the-badge&logo=chartdotjs&logoColor=white)
![Status](https://img.shields.io/badge/Status-Interactive%20Dashboard-D4AF37?style=for-the-badge)

Dashboard executivo interativo desenvolvido para análise evolutiva de vendas a partir da base `porsche_database_sanitized.xlsx`, com filtros dinâmicos, KPIs, gráficos e tabelas analíticas por cidade[cite: 22, 23, 31, 32, 33, 34].

- **Autor:** Cristian Eduardo Urcia Diaz[cite: 28, 31]
- **Original URL (CodePen):** [https://codepen.io/editor/Cristian-Eduardo-Urcia-Diaz/pen/019f1e42-64c1-7793-93b8-f2b4aa50d1f3](https://codepen.io/editor/Cristian-Eduardo-Urcia-Diaz/pen/019f1e42-64c1-7793-93b8-f2b4aa50d1f3)[cite: 28, 35]

> 💡 **Visão geral do dataset (20 registros):** Faturamento bruto de **$2,834,350.00**, **20** unidades vendidas, **MY 2024** como ano mais vendido e ticket médio por unidade de **$141,717.50**[cite: 23, 32].

---

## 📊 Principais Funcionalidades

- **KPIs Executivos:** Faturamento Bruto, Unidades Vendidas, *Model Year* Mais Vendido e Ticket Médio por Unidade[cite: 22, 32].
- **Filtros Dinâmicos:** Filtragem cruzada por **Modelo de Porsche**, **Model Year (MY)**, **Cidade** e **Pay Method**, além do botão **Limpar Seleções**[cite: 22, 32, 34].
- **Gráficos Interativos (Chart.js):**
  - **Evolução Temporal de Vendas (Histórico):** Faturamento mensal (`YYYY-MM`) ordenado cronologicamente[cite: 22, 23, 32, 33].
  - **Volumetria de Vendas por Modelo:** Quantidade de unidades vendidas por modelo[cite: 22, 23, 33].
  - **Distribuição por Pay Method:** Participação dos meios de pagamento em gráfico *doughnut*[cite: 22, 23, 33].
- **Tabelas de Negócio por Cidade:**
  - **Principais Modelos por Cidade:** Modelo líder e volume de unidades[cite: 22, 23, 34].
  - **Insight de Demanda & Atratividade Local:** Faturamento acumulado e quilometragem média (`mi`) por cidade[cite: 22, 23, 34].

---

## 📁 Estrutura da Pasta

- `src/` — Código-fonte da aplicação (`index.html`, `style.css`, `script.js`)[cite: 22, 23, 24, 35].
- `dist/` — Arquivos de distribuição/build do projeto.
- `LICENSE.txt` — Licença MIT[cite: 28, 35].
- `README.md` — Documentação do projeto[cite: 29, 35].

---

## 🚀 Como Executar Localmente

1. Baixe ou clone este repositório.
2. Abra o arquivo `index.html` no navegador (ou utilize um servidor local como o *Live Server* no VS Code)[cite: 22].
3. Use os filtros laterais para explorar os indicadores em tempo real[cite: 22, 31, 32].
