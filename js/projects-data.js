/* Único lugar para cadastrar projetos. Campos opcionais (objective, problem,
   features, technical, role, demo, demoLabel) só aparecem no modal se preenchidos.
   repo: URL do GitHub ou null. image: caminho do preview (ou omita para usar o preview em CSS).
   fit: "contain" para imagens que não devem ser cortadas (ex.: gráficos). */
window.PORTFOLIO_PROJECTS = [
  {
    id: "cartbotv2", title: "CartBotV2", category: "IA", status: "Projeto de equipe", featured: true,
    image: "assets/img/cartbotv2.webp", fit: "contain", alt: "Gráfico de distribuição dos tipos de dúvidas recebidas pelo CartBotV2",
    summary: "Assistente automotivo com chat interativo e respostas geradas por IA.",
    description: "Assistente digital voltado ao setor automotivo, com interface de chat moderna para responder dúvidas e simular atendimentos. As respostas são geradas pelo modelo Gemini 2.0 Flash (Google AI).",
    features: ["Interface de chat interativa", "Respostas automáticas contextualizadas sobre o setor automotivo", "Design moderno em HTML, CSS e JavaScript", "Estrutura leve, fácil de rodar localmente"],
    technical: ["IA generativa: Gemini 2.0 Flash, sem treinamento manual", "Avaliação do projeto: tempo médio de resposta (~1,8 s) e coerência das respostas (> 90%), conforme o README"],
    role: "Desenvolvedor e designer, em equipe de três integrantes.",
    tech: ["HTML", "CSS", "JavaScript", "Gemini API"],
    repo: "https://github.com/RianMasc/CartBotV2",
    demo: "https://www.youtube.com/watch?v=aIhegVi3pVA", demoLabel: "Assistir ao vídeo do projeto ↗"
  },
  {
    id: "conecta-geracoes", title: "Conecta Gerações", category: "Extensão", status: "Projeto de extensão",
    image: "assets/img/conecta-geracoes.webp", alt: "Dashboard do sistema Conecta Gerações",
    summary: "Sistema de apoio a pessoas mais velhas com dificuldades no uso do celular.",
    description: "Projeto de extensão em inclusão digital, voltado a ajudar pessoas com mais idade que têm dificuldades com o uso do celular. A versão 2.0 reúne o acompanhamento dos participantes e dos encontros em um sistema web.",
    features: ["Dashboard com indicadores e atividade recente", "Cadastro, busca, edição, exclusão e perfil de participantes", "Quatro encontros com materiais didáticos", "Registro de presença e aprendizado", "Relatório com indicadores e impressão", "Acessibilidade: fonte ampliada e alto contraste", "Layout responsivo"],
    technical: ["Aplicação web em Flask com banco SQLite", "Testes automatizados com pytest"],
    tech: ["Python", "Flask", "SQLite", "JavaScript", "HTML", "CSS", "Mermaid"],
    repo: "https://github.com/RianMasc/Conecta-Geral/tree/main/projeto_extensao"
  },
  {
    id: "techfix", title: "TechFix", category: "Web", status: "Projeto semestral",
    image: "assets/img/techfix.webp", alt: "Dashboard executivo do sistema TechFix",
    summary: "Sistema de gestão de chamados técnicos e ordens de serviço para TI.",
    description: "Sistema web para controle de suporte técnico e ordens de serviço da TechFix Solutions, com cadastro de clientes, equipamentos e chamados, desenvolvido como projeto semestral da faculdade.",
    features: ["Login administrativo", "Dashboard executivo", "Cadastro de clientes e equipamentos", "Abertura e acompanhamento de chamados", "Ordens de serviço com impressão e PDF", "Relatórios"],
    technical: ["PDO com prepared statements contra SQL Injection", "Saída de dados sanitizada contra XSS", "Banco SQLite criado automaticamente no primeiro acesso", "Interface com Bootstrap 5 em tema escuro e sidebar dinâmica"],
    tech: ["PHP", "SQLite", "Bootstrap 5", "JavaScript", "CSS"],
    repo: "https://github.com/RianMasc/TechFix"
  },
  {
    id: "ver-alem", title: "Ver Além", category: "Extensão", status: "Projeto de extensão",
    image: "assets/img/ver-alem.webp", alt: "Página inicial do aplicativo Ver Além",
    summary: "Aplicativo web de tecnologia assistiva para pessoas com deficiência visual.",
    description: "Projeto de extensão em tecnologia assistiva e inclusão digital: um aplicativo web que apoia pessoas com deficiência visual na leitura e na localização, rodando inteiramente no navegador.",
    features: ["Leitor de texto (OCR) que lê em voz alta textos captados pela câmera ou por imagem, com aviso de pouca luz", "GPS com voz: localização, rota a pé e orientação curva a curva", "Reconhecimento de objetos, informando posição (esquerda, frente, direita) e proximidade", "Interface acessível: ajuste de voz, letra maior/menor, alto contraste e comandos de voz", "Questionário de satisfação e autoavaliação, exportável em CSV"],
    technical: ["Tesseract.js (OCR em português) e síntese de voz do navegador", "TensorFlow.js com modelo COCO-SSD (80 categorias)", "Leaflet, OpenStreetMap (Nominatim) e rotas OSRM", "HTML semântico, ARIA e foco visível"],
    tech: ["JavaScript", "TensorFlow.js", "Tesseract.js", "Leaflet", "HTML", "CSS"],
    repo: "https://github.com/RianMasc/ver-alem"
  },
  {
    id: "desde-o-sim", title: "Desde o Nosso Sim", category: "Pessoal", status: "Projeto pessoal",
    image: "assets/img/desde-o-sim.webp", alt: "Tela de abertura do site Desde o Nosso Sim", position: "center",
    summary: "Site comemorativo criado para minha noiva.",
    description: "Projeto pessoal criado para minha noiva: um site em formato de telas navegáveis, com fotos, música e efeitos sonoros, para celebrar os primeiros meses de noivado.",
    tech: ["HTML", "CSS", "JavaScript"],
    repo: "https://github.com/RianMasc/desde-o-sim"
  },
  {
    id: "academicos", title: "Projetos acadêmicos", category: "Acadêmico", status: "Graduação", featured: true,
    preview: "terminal",
    summary: "Desafios de programação e sistemas desenvolvidos na graduação.",
    description: "Coleção de trabalhos desenvolvidos durante a graduação, incluindo desafios de programação e sistemas.",
    tech: ["C", "C#", ".NET", "SQL"],
    repo: null
  }
];

window.PORTFOLIO_STACK = [
  { group: "Linguagens", items: [["C", "fundamentos · lógica"], ["C#", ".NET · aplicações"], ["Python", "automação · dados · IA"], ["JavaScript", "interação · web"], ["PHP", "sistemas web"]] },
  { group: "Front-end", items: [["HTML / CSS", "interfaces · responsividade"], ["Bootstrap", "layouts responsivos"]] },
  { group: "Back-end e dados", items: [[".NET", "aplicações em C#"], ["Flask", "aplicações web em Python"], ["SQL", "dados · SQLite"]] },
  { group: "IA e bibliotecas", items: [["Gemini API", "chatbot com IA generativa"], ["TensorFlow.js", "reconhecimento de objetos"], ["Tesseract.js", "OCR no navegador"], ["Leaflet", "mapas · rotas"]] },
  { group: "Ferramentas", items: [["Git", "versionamento"], ["VS Code", "desenvolvimento"]] },
  { group: "Ferramentas de IA", items: [["Claude", "assistente de IA"], ["ChatGPT", "assistente de IA"], ["Base44", "criação de apps com IA"], ["Qwen", "modelo de IA"]] }
];
