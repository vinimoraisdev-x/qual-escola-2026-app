# Qual a Escola do SUAS que eu quero? — Relatórios

Aplicativo local que lê a planilha da pesquisa e gera o relatório geral, o relatório da equipe SAS e um relatório para cada Região de Desenvolvimento.

## Como abrir na web

1. Abra `https://vinimoraisdev-x.github.io/qual-escola-2026-app/`.

## Como abrir

1. Dê dois cliques em `iniciar.bat`, ou execute `node server.js`.
2. Abra `http://127.0.0.1:8780`.
3. A base usada é `dados/base.xlsx`.
4. O relatório abre sem os comentários. Marque **Incluir comentários no relatório** se quiser as respostas abertas.
5. Escolha **PDF computador** para o relatório em páginas A4 no formato da tela grande, ou **PDF celular** para o formato de leitura do celular.
6. Em telas menores, use **Relatórios** para abrir a lista de recortes e os botões de PDF.

## Recortes

- **Relatório geral**: 175 respostas, incluindo as 11 respostas da equipe SAS, e o monitoramento dos 185 municípios.
- **Equipe SAS**: somente as respostas com RD `ESTADO`.
- **Regiões**: um relatório por RD, com municípios, adesão e gráficos daquela região.

Os totais dos gráficos são calculados a partir de `BASE_DADOS`, no mesmo formato da aba `BASE_GRÁFICOS`.
