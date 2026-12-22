(function (global) {
  const RD_ORDER = [
    "RMR",
    "MATA NORTE",
    "MATA SUL",
    "AGRESTE CENTRAL",
    "AGRESTE MERIDIONAL",
    "AGRESTE SETENTRIONAL",
    "SERTÃO CENTRAL",
    "SERTÃO DO ARARIPE",
    "SERTÃO DO ITAPARICA",
    "SERTÃO DO MOXOTÓ",
    "SERTÃO DO PAJEÚ",
    "SERTÃO DO SÃO FRANCISCO",
  ];

  const RD_LABEL = {
    RMR: "Região Metropolitana do Recife",
    "MATA NORTE": "Zona da Mata Norte",
    "MATA SUL": "Zona da Mata Sul",
    "AGRESTE CENTRAL": "Agreste Central",
    "AGRESTE MERIDIONAL": "Agreste Meridional",
    "AGRESTE SETENTRIONAL": "Agreste Setentrional",
    "SERTÃO CENTRAL": "Sertão Central",
    "SERTÃO DO ARARIPE": "Sertão do Araripe",
    "SERTÃO DO ITAPARICA": "Sertão de Itaparica",
    "SERTÃO DO MOXOTÓ": "Sertão do Moxotó",
    "SERTÃO DO PAJEÚ": "Sertão do Pajeú",
    "SERTÃO DO SÃO FRANCISCO": "Sertão do São Francisco",
    ESTADO: "Equipe SAS / Gestão Estadual",
    GERAL: "Relatório Geral",
  };

  const LIKERT_TITLE = "Escala de Concordância (Likert)\nPara o novo PPP da ESFOSUAS/PE, qual o grau de relevância que você atribui a cada um dos princípios abaixo para a formação no SUAS?";

  const QUESTIONS = [
    { block: "Perfil dos respondentes", title: "Formação", col: "Nível de Escolaridade:", cats: ["GRADUAÇÃO", "ESPECIALIZAÇÃO MBA / PÓS GRADUAÇÃO", "ENSINO MÉDIO", "MESTRADO", "DOUTORADO"] },
    { block: "Perfil dos respondentes", title: "Gestão Municipal", col: "Gestão Municipal", cats: ["Proteção Social Básica", "Gestão do Fundo de Assistência Social", "Vigilância Socioassistencial /Cadastro Único", "Proteção Social Especial", "Gestão do Sistema - SUAS", "Gestão do Trabalho", "Apoio às Instâncias de Deliberação"], empty: "Não informado" },
    { block: "Perfil dos respondentes", title: "Vínculo Empregatício", col: "Vínculo Empregatício:", cats: ["Servidor - Concursado/Estatutário", "Cargo comissionado", "Contrato temporário", "Terceirizado / CLT", "Servidor - Celetista / CLT"] },
    { block: "Diagnóstico socioterritorial e planejamento", title: "Diagnóstico Socioterritorial e Planejamento [Em sua área de atuação, tem organização de tempo e espaço dedicados ao planejamento?]", col: "2. Diagnóstico Socioterritorial e Planejamento [Em sua área de atuação, tem organização de tempo e espaço dedicados ao planejamento?]", cats: ["Sim", "Não"], empty: "Não informado" },
    { block: "Diagnóstico socioterritorial e planejamento", title: "Diagnóstico Socioterritorial e Planejamento [Em seus processos de planejamento, são considerados o diagnóstico socioterritorial, a coleta e a organização de dados?]", col: "2. Diagnóstico Socioterritorial e Planejamento [Em seus processos de planejamento, são considerados o diagnóstico socioterritorial, a coleta e a organização de dados?]", cats: ["Sim", "Não"], empty: "Não informado" },
    { block: "Diagnóstico socioterritorial e planejamento", title: "Diagnóstico Socioterritorial e Planejamento [Na organização dos diagnósticos, escutam os usuários?]", col: "2. Diagnóstico Socioterritorial e Planejamento [Na organização dos diagnósticos, escutam os usuários?]", cats: ["Sim", "Não"], empty: "Não informado" },
    { block: "Diagnóstico socioterritorial e planejamento", title: "Diagnóstico Socioterritorial e Planejamento [E estes/as usuários(as) participam de alguma forma do Planejamento?]", col: "2. Diagnóstico Socioterritorial e Planejamento [E estes/as usuários(as) participam de alguma forma do Planejamento?]", cats: ["Sim", "Não"], empty: "Não informado" },
    { block: "Diagnóstico socioterritorial e planejamento", title: "Diagnóstico Socioterritorial e Planejamento [Em seu cotidiano, há organização de tempo e espaço para encontros coletivos de discussão e estudo?]", col: "2. Diagnóstico Socioterritorial e Planejamento [Em seu cotidiano, há organização de tempo e espaço para encontros coletivos de discussão e estudo?]", cats: ["Sim", "Não"], empty: "Não informado" },
    { block: "Diagnóstico socioterritorial e planejamento", title: "Diagnóstico Socioterritorial e Planejamento [Em seu cotidiano, há organização de tempo e espaço para o acompanhamento, monitoramento e avaliação dos resultados das ações implementadas?]", col: "2. Diagnóstico Socioterritorial e Planejamento [Em seu cotidiano, há organização de tempo e espaço para o acompanhamento, monitoramento e avaliação dos resultados das ações implementadas?]", cats: ["Sim", "Não"], empty: "Não informado" },
    { block: "Princípios para a formação no SUAS", title: LIKERT_TITLE + "\n[Interdisciplinaridade e intersetorialidade]", colStart: "Parte A: Escala de Concordância (Likert)", colHas: "Interdisciplinaridade e intersetorialidade", cats: ["Muito Importante", "Importante", "Pouco Importante"], empty: "Não informado" },
    { block: "Princípios para a formação no SUAS", title: LIKERT_TITLE + "\n[Centralidade nos processos de trabalho]", colStart: "Parte A: Escala de Concordância (Likert)", colHas: "Centralidade nos processos de trabalho", cats: ["Muito Importante", "Importante", "Pouco Importante"], empty: "Não informado" },
    { block: "Princípios para a formação no SUAS", title: "Indissociabilidade entre teoria e prática profissional.", col: "Indissociabilidade entre teoria e prática profissional.", cats: ["1", "2", "3", "4"], empty: "Não informado", rank: true },
    { block: "Princípios para a formação no SUAS", title: "Gestão democrática e participativa da escola.", col: "Gestão democrática e participativa da escola.", cats: ["1", "2", "3", "4"], empty: "Não informado", rank: true },
    { block: "Princípios para a formação no SUAS", title: "Descentralização político-pedagógica (considerar as especificidades dos territórios).", col: "Descentralização político-pedagógica (considerar as especificidades dos territórios).", cats: ["1", "2", "3", "4"], empty: "Não informado", rank: true },
    { block: "Princípios para a formação no SUAS", title: "Educação permanente como direito do trabalhador.", col: "Educação permanente como direito do trabalhador.", cats: ["1", "2", "3", "4"], empty: "Não informado", rank: true },
    { block: "Diretrizes da Escola", title: "Educação de qualidade e de forma sistemática e continuada.", col: "Educação de qualidade e de forma sistemática e continuada", cats: ["x", "Não informado"], marked: true },
    { block: "Diretrizes da Escola", title: "Primazia de investimentos na capacitação.", col: "Primazia de investimentos na capacitação", cats: ["x", "Não informado"], marked: true },
    { block: "Diretrizes da Escola", title: "Respeito às diferenças territoriais.", col: "Respeito às diferenças territoriais", cats: ["x", "Não informado"], marked: true },
    { block: "Diretrizes da Escola", title: "Previsão de acompanhamento, monitoramento e avaliação.", col: "Previsão de acompanhamento, monitoramento e avaliação", cats: ["x", "Não informado"], marked: true },
    { block: "Estrutura da Escola", title: "Ambiente Virtual de Aprendizagem (AVA) moderno e acessível.", col: "Ambiente Virtual de Aprendizagem (AVA) moderno e acessível.", cats: ["1", "2", "3", "4"], empty: "Não informado", rank: true },
    { block: "Estrutura da Escola", title: "Coordenação técnica/administrativa ou Secretaria Executiva.", col: "Coordenação técnica/administrativa ou Secretaria Executiva.", cats: ["1", "2", "3", "4"], empty: "Não informado", rank: true },
    { block: "Estrutura da Escola", title: "Coordenação pedagógica para acompanhar o cursista e apoiar professores/conteudistas.", col: "Coordenação pedagógica para acompanhar o cursista e apoiar professores/conteudistas.", cats: ["1", "2", "3", "4"], empty: "Não informado", rank: true },
    { block: "Estrutura da Escola", title: "Núcleo de Estudos e Pesquisas pertinente ao SUAS.", col: "Núcleo de Estudos e Pesquisas pertinente ao SUAS.", cats: ["1", "2", "3", "4"], empty: "Não informado", rank: true },
    { block: "Estrutura da Escola", title: "Biblioteca Virtual e Física.", col: "Biblioteca Virtual e Física.", cats: ["1", "2", "3", "4"], empty: "Não informado", rank: true },
    { block: "Modalidades de ensino", title: "Presencial: Cursistas e facilitadores se reúnem de forma presencial no local de realização do curso.", col: "Presencial: Cursistas e facilitadores se reúnem de forma presencial no local de realização do curso.", cats: ["x", "Não informado"], marked: true },
    { block: "Modalidades de ensino", title: "Híbrido: Reúne atividades presenciais e on-line (síncrono) ao mesmo tempo.", col: "Híbrido: Reúne atividades presenciais e on-line (síncrono) ao mesmo tempo.", cats: ["x", "Não informado"], marked: true },
    { block: "Modalidades de ensino", title: "Síncrono: As aulas acontecem em tempo real, ao vivo, com professores e cursistas on-line ao mesmo tempo.", col: "Síncrono: As aulas acontecem em tempo real, ao vivo, com professores e cursistas on-line ao mesmo tempo.", cats: ["x", "Não informado"], marked: true },
    { block: "Modalidades de ensino", title: "Autoinstrucional: O curso acontece conforme cronograma da turma, com apenas 02 encontros programados.", col: "Autoinstrucional: O curso acontece conforme cronograma da turma, com apenas 02 encontros programados.", cats: ["x", "Não informado"], marked: true },
    { block: "Modalidades de ensino", title: "Caso opte por modalidades síncronas, assíncronas ou híbridas, você possui equipamentos e internet adequados no seu local de trabalho para acompanhar as aulas?", colStart: "Caso opte por modalidades síncronas", cats: ["Sim", "Não", "Parcialmente"], empty: "Não informado" },
    { block: "Percursos, ações e carga horária", title: "Em qual destes percursos organizados você tem mais interesse em realizar cursos?", col: "Em qual destes percursos organizados você tem mais interesse em realizar cursos?", cats: ["Cursos para a função de provimentos dos serviços e benefícios socioassistenciais", "Cursos para a função da Gestão do SUAS", "Cursos para a função do Controle Social do SUAS"], empty: "Não informado" },
    { block: "Percursos, ações e carga horária", title: "Introdutória: Prioridade para os profissionais que estão chegando, contextualizando o SUAS.", col: "Introdutória: Prioridade para os profissionais que estão chegando, contextualizando o SUAS.", cats: ["x", "Não informado"], marked: true },
    { block: "Percursos, ações e carga horária", title: "Atualização: Atualiza os que já estão no SUAS, discutindo os processos vigentes.", col: "Atualização: Atualiza os que já estão no SUAS, discutindo os processos vigentes.", cats: ["x", "Não informado"], marked: true },
    { block: "Percursos, ações e carga horária", title: "Supervisão Técnico-Pedagógica: Estar lado a lado com as equipes de trabalho, discutindo seus desafios mais urgentes.", col: "Supervisão Técnico-Pedagógica: Estar lado a lado com as equipes de trabalho, discutindo seus desafios mais urgentes.", cats: ["x", "Não informado"], marked: true },
    { block: "Percursos, ações e carga horária", title: "Pós-Graduação: Especialização em temas pertinentes à política e ao Sistema SUAS.", col: "Pós-Graduação: Especialização em temas pertinentes à política e ao Sistema SUAS.", cats: ["x", "Não informado"], marked: true },
    { block: "Percursos, ações e carga horária", title: "Cursos de 20 horas (distribuídas em 2 dias e meio).", col: "Cursos de 20 horas (distribuídas em 2 dias e meio)", cats: ["x", "Não informado"], marked: true },
    { block: "Percursos, ações e carga horária", title: "Cursos de 20 horas (distribuídas em 5 dias).", col: "Cursos de 20 horas (distribuídas em 5 dias)", cats: ["x", "Não informado"], marked: true },
    { block: "Percursos, ações e carga horária", title: "Cursos de 40 horas (1 módulo de 5 dias seguidos na mesma semana).", col: "Cursos de 40 horas (1 módulo de 5 dias seguidos na mesma semana)", cats: ["x", "Não informado"], marked: true },
    { block: "Percursos, ações e carga horária", title: "Cursos de 40 horas (2 módulos de 2 dias e meio, em 2 semanas diferentes).", col: "Cursos de 40 horas (2 módulos de 2 dias e meio, em 2 semanas diferentes)", cats: ["x", "Não informado"], marked: true },
    { block: "Outras formações e acessibilidade", title: "Na perspectiva de outras formações de Nível Médio, Aperfeiçoamento e Pós-Graduação, quais atendem melhor sua necessidade?", colStart: "Na perspectiva de outras formações de Nível Médio", cats: ["Aperfeiçoamento com carga horária de 180 horas/aula", "Especialização (Pós-Graduação) com 360 horas/aula", "Formação de Nível Médio com carga horária mínima de 1.800 horas/aula", "Mestrado Profissional (cerca de 2 anos de curso)"], empty: "Não informado" },
    { block: "Outras formações e acessibilidade", title: "Rodas de Diálogos com 2 horas/aula (síncrona).", col: "Rodas de Diálogos com 2 horas/aula (síncrona)", cats: ["x", "Não informado"], marked: true },
    { block: "Outras formações e acessibilidade", title: "Rodas de Diálogos com 4 horas/aula (presencial).", col: "Rodas de Diálogos com 4 horas/aula (presencial)", cats: ["x", "Não informado"], marked: true },
    { block: "Outras formações e acessibilidade", title: "Oficinas com 4 horas/aula (presencial).", col: "Oficinas com 4 horas/aula (presencial)", cats: ["x", "Não informado"], marked: true },
    { block: "Outras formações e acessibilidade", title: "Para garantir sua plena participação e autonomia nas atividades formativas da ESFOSUAS/PE (presenciais ou virtuais), você necessita de algum recurso de acessibilidade ou tecnologia assistiva?", colStart: "Para garantir sua plena participação", cats: ["Não necessito de recursos específicos.", "Sim, acessibilidade comunicacional/atitudinal (Intérprete de Libras, leitura labial, tempo estendido para atividades).", "Sim, recursos de Tecnologia Assistiva para EAD/AVA (audiodescrição, leitor de tela, textos em formatos acessíveis/PDF pesquisável, legendas em vídeos)."], empty: "Não informado" },
  ];

  function norm(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .toUpperCase();
  }

  function cleanRow(row) {
    const out = {};
    Object.keys(row).forEach((key) => {
      out[String(key).replace(/\s+/g, " ").trim()] = String(row[key] ?? "").trim();
    });
    return out;
  }

  function findCol(row, question) {
    const keys = Object.keys(row);
    if (question.col && row[question.col] !== undefined) return question.col;
    if (question.col) {
      const exact = keys.find((key) => norm(key) === norm(question.col));
      if (exact) return exact;
    }
    return keys.find((key) => {
      const n = norm(key);
      if (question.colHas && !n.includes(norm(question.colHas))) return false;
      if (question.colStart && !n.startsWith(norm(question.colStart)) && !n.includes(norm(question.colStart))) return false;
      if (question.col && n.includes(norm(question.col).slice(0, 40))) return true;
      return Boolean(question.colStart || question.colHas);
    });
  }

  function isEstado(row) {
    const rd = norm(row.RD);
    const mun = norm(row["Município de Atuação:"]);
    return rd === "ESTADO" || mun.startsWith("ESTADO");
  }

  function sheetRows(wb, name) {
    const sheet = wb.Sheets[name];
    if (!sheet) return [];
    return XLSX.utils.sheet_to_json(sheet, { defval: "", raw: false }).map(cleanRow);
  }

  function parseWorkbook(wb) {
    let rows = sheetRows(wb, "BASE_DADOS").filter((row) => row["Nível de Escolaridade:"] || row["Município de Atuação:"] || row.RD);
    if (!rows.length) {
      const first = wb.SheetNames[0];
      rows = sheetRows(wb, first).filter((row) => row["Nível de Escolaridade:"] || row["Município de Atuação:"]);
    }
    const monitoramento = sheetRows(wb, "MONITORAMENTO").filter((row) => row.MUNICÍPIO && RD_ORDER.includes(row.RD));
    return { rows, monitoramento };
  }

  function municipiosDaRd(monitoramento, rd) {
    return monitoramento.filter((row) => row.RD === rd);
  }

  function scopeRows(data, scope) {
    if (scope === "GERAL") return data.rows;
    if (scope === "ESTADO") return data.rows.filter(isEstado);
    return data.rows.filter((row) => row.RD === scope);
  }

  function kpis(data, scope) {
    const rows = scopeRows(data, scope);
    if (scope === "ESTADO") {
      return {
        title: "RELATÓRIO EQUIPE SAS",
        subtitle: "Respostas da Gestão Estadual",
        munisTotal: null,
        munisResp: null,
        pct: null,
        respostas: rows.length,
        estado: rows.length,
      };
    }
    if (scope === "GERAL") {
      const munis = data.monitoramento;
      const responded = munis.filter((row) => Number(row["QNT RESPOSTAS"] || 0) > 0 || norm(row.RESPONDIDO) === "RESPONDIDO").length;
      const municipal = data.rows.filter((row) => !isEstado(row)).length;
      const estado = data.rows.filter(isEstado).length;
      return {
        title: "RELATÓRIO GERAL",
        subtitle: "Municípios e equipe SAS",
        munisTotal: munis.length || 185,
        munisResp: responded,
        pct: munis.length ? Math.round((responded / munis.length) * 100) : 0,
        respostas: rows.length,
        municipal,
        estado,
      };
    }
    const munis = municipiosDaRd(data.monitoramento, scope);
    const responded = munis.filter((row) => Number(row["QNT RESPOSTAS"] || 0) > 0 || norm(row.RESPONDIDO) === "RESPONDIDO").length;
    return {
      title: "RELATÓRIO " + scope,
      subtitle: RD_LABEL[scope] || scope,
      munisTotal: munis.length,
      munisResp: responded,
      pct: munis.length ? Math.round((responded / munis.length) * 100) : 0,
      respostas: rows.length,
    };
  }

  function countQuestion(rows, question) {
    const sample = rows[0] || {};
    const col = findCol(sample, question) || question.col;
    const items = question.cats.map((label) => ({
      label: question.rank ? label + "ª opção" : question.marked && norm(label) === "X" ? "Marcaram esta opção" : label,
      key: label,
      value: 0,
    }));
    let empty = 0;
    rows.forEach((row) => {
      const raw = String(row[col] || "").trim();
      if (!raw) {
        empty += 1;
        return;
      }
      const hit = items.find((item) => norm(item.key) === norm(raw));
      if (hit) hit.value += 1;
      else empty += 1;
    });
    if (question.empty || (question.rank && empty)) items.push({ label: question.empty || "Não informado", key: question.empty || "Não informado", value: empty });
    const total = rows.length;
    return items
      .filter((item) => !(item.label === "Não informado" && item.value === 0))
      .map((item) => ({
        ...item,
        pct: total ? Math.round((item.value / total) * 100) : 0,
      }));
  }

  function buildCharts(rows) {
    return QUESTIONS.map((question) => ({
      block: question.block,
      title: question.title,
      rank: Boolean(question.rank),
      items: countQuestion(rows, question),
      base: rows.length,
    }));
  }

  function comments(rows) {
    const sample = rows[0] || {};
    const openKey = Object.keys(sample).find((key) => norm(key).includes("ESSE ESPACO E SEU"));
    const principleKey = Object.keys(sample).find((key) => norm(key).includes("INCLUA OUTRA DIRETRIZ"));
    const munKey = Object.keys(sample).find((key) => norm(key).startsWith("MUNICIPIO DE ATUACAO"));
    const pick = (key) =>
      rows
        .map((row) => ({
          municipio: String(row[munKey] || row.RD || "").trim(),
          texto: String(row[key] || "").replace(/\s+/g, " ").trim(),
        }))
        .filter((item) => item.texto && item.texto.length > 8);
    return {
      principios: principleKey ? pick(principleKey) : [],
      escola: openKey ? pick(openKey) : [],
    };
  }

  function panorama(data) {
    return RD_ORDER.map((rd) => {
      const munis = municipiosDaRd(data.monitoramento, rd);
      const rows = data.rows.filter((row) => row.RD === rd);
      const responded = munis.filter((row) => Number(row["QNT RESPOSTAS"] || 0) > 0 || norm(row.RESPONDIDO) === "RESPONDIDO").length;
      return {
        rd,
        label: RD_LABEL[rd],
        munis: munis.length,
        responded,
        pct: munis.length ? Math.round((responded / munis.length) * 100) : 0,
        respostas: rows.length,
      };
    });
  }

  global.QualEscolaEngine = {
    RD_ORDER,
    RD_LABEL,
    QUESTIONS,
    parseWorkbook,
    scopeRows,
    kpis,
    buildCharts,
    panorama,
    comments,
    isEstado,
  };
})(window);
