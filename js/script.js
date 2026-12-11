
/* PROJETOS */
const projetos = {
    aws: {
        categoria: "CLOUD COMPUTING",
        titulo: "Infraestrutura AWS",
        descricao: "Projeto acadêmico desenvolvido na disciplina de Cloud Computing, com foco na construção e configuração de uma arquitetura de rede na Amazon Web Services.",
        atividades: [
            "Criação e configuração de VPC e sub-redes públicas e privadas.",
            "Configuração de Internet Gateway e NAT Gateway.",
            "Implementação de instâncias EC2 e armazenamento S3.",
            "Configuração de permissões e políticas utilizando IAM.",
            "Implementação de balanceamento de carga com Application Load Balancer."
        ],
        tecnologias: ["AWS", "VPC", "EC2", "S3", "IAM", "ALB"]
    },

    dashboard: {
        categoria: "DESENVOLVIMENTO WEB",
        titulo: "Dashboard de Indicadores Econômicos",
        descricao: "Aplicação web desenvolvida para consultar e visualizar indicadores econômicos, utilizando dados do Banco Central do Brasil.",
        atividades: [
            "Desenvolvimento da aplicação utilizando Python e Flask.",
            "Integração com banco de dados PostgreSQL hospedado na Aiven.io.",
            "Consulta e organização de séries históricas do Banco Central.",
            "Configuração de variáveis de ambiente e conexão com banco de dados.",
            "Publicação da aplicação utilizando Render."
        ],
        tecnologias: ["Python", "Flask", "PostgreSQL", "Aiven.io", "Render"]
    },

    terraform: {
        categoria: "AUTOMAÇÃO E DEVOPS",
        titulo: "Infraestrutura como Código",
        descricao: "Projeto acadêmico com foco na automação do provisionamento de infraestrutura utilizando Terraform e GitHub Actions.",
        atividades: [
            "Definição de infraestrutura utilizando arquivos Terraform.",
            "Versionamento do código com Git e GitHub.",
            "Configuração de fluxos automatizados com GitHub Actions.",
            "Execução e acompanhamento do pipeline de provisionamento.",
            "Aplicação dos conceitos de Infraestrutura como Código e CI/CD."
        ],
        tecnologias: ["Terraform", "GitHub", "GitHub Actions", "CI/CD"]
    }
};

function abrirProjeto(id) {
    const projeto = projetos[id];

    if (!projeto) return;

    document.getElementById("detail-category").textContent = projeto.categoria;
    document.getElementById("detail-title").textContent = projeto.titulo;
    document.getElementById("detail-description").textContent = projeto.descricao;

    const atividades = document.getElementById("detail-activities");
    atividades.innerHTML = "";

    projeto.atividades.forEach(atividade => {
        const item = document.createElement("li");
        item.textContent = atividade;
        atividades.appendChild(item);
    });

    const tags = document.getElementById("detail-tags");
    tags.innerHTML = "";

    projeto.tecnologias.forEach(tecnologia => {
        const tag = document.createElement("span");
        tag.textContent = tecnologia;
        tags.appendChild(tag);
    });

    const detalhes = document.getElementById("project-details");
    detalhes.classList.add("active");

    detalhes.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

function fecharProjeto() {
    document.getElementById("project-details")
        .classList.remove("active");
}


/* TRADUÇÃO PORTUGUÊS / INGLÊS */
const traducoes = {
  pt: {
    "nav-home":"Início", "nav-about":"Sobre", "nav-skills":"Habilidades",
    "nav-projects":"Projetos", "nav-contact":"Contato",
    "hero-welcome":"OLÁ, SEJA BEM-VINDO(A)",
    "hero-title":"Transformando ideias em soluções digitais.",
    "hero-role":"Estudante de Engenharia de Software",
    "hero-description":"Tecnologia, criatividade e desenvolvimento construindo novas possibilidades.",
    "hero-button":"Conheça meus projetos",
    "about-subtitle":"CONHEÇA MINHA TRAJETÓRIA", "about-title":"Sobre mim",
    "about-p1":"Sou estudante de Engenharia de Software e monitora de informática, com interesse em desenvolvimento de sistemas, tecnologia e computação em nuvem.",
    "about-p2":"Busco constantemente ampliar meus conhecimentos em programação, infraestrutura, desenvolvimento web e criação de soluções digitais.",
    "about-p3":"Acredito que a tecnologia é uma ferramenta de transformação e estou sempre em busca de novos desafios e aprendizados.",
    "skills-subtitle":"TECNOLOGIAS E CONHECIMENTOS", "skills-title":"Minhas Habilidades",
    "skills-description":"Ferramentas e tecnologias que fazem parte da minha jornada na Engenharia de Software.",
    "skill-python":"Programação", "skill-aws":"Computação em nuvem",
    "skill-terraform":"Infraestrutura como código", "skill-database":"Banco de dados",
    "skill-git":"Versionamento", "skill-web":"Desenvolvimento web",
    "projects-subtitle":"PORTFÓLIO PROFISSIONAL", "projects-title":"Projetos em Destaque",
    "projects-description":"Projetos acadêmicos e experiências práticas desenvolvidos durante minha jornada em Engenharia de Software.",
    "project-aws-category":"COMPUTAÇÃO EM NUVEM", "project-aws-title":"Infraestrutura AWS",
    "project-aws-description":"Construção e configuração de uma arquitetura em nuvem utilizando serviços da Amazon Web Services, com foco em redes, segurança e disponibilidade.",
    "project-dashboard-category":"DESENVOLVIMENTO WEB", "project-dashboard-title":"Dashboard Econômico",
    "project-dashboard-description":"Aplicação web para consulta e visualização de indicadores econômicos, utilizando Python, Flask e banco de dados PostgreSQL.",
    "project-terraform-category":"AUTOMAÇÃO E DEVOPS", "project-terraform-title":"Infraestrutura como Código",
    "project-terraform-description":"Automação do provisionamento de infraestrutura utilizando Terraform e GitHub Actions, aplicando conceitos de IaC e CI/CD.",
    "project-details-button":"Ver detalhes",
    "detail-activities-title":"Principais atividades", "detail-tech-title":"Tecnologias utilizadas",
    "contact-subtitle":"VAMOS CONVERSAR", "contact-title":"Entre em contato",
    "contact-description":"Tem alguma oportunidade, projeto ou ideia? Será um prazer conversar com você.",
    "email-description":"Envie uma mensagem", "linkedin-description":"Conecte-se comigo",
    "github-description":"Conheça meus projetos",
    "footer-description":"Desenvolvido com dedicação e tecnologia.", "back-top":"Voltar ao topo ↑"
  },
  en: {
    "nav-home":"Home", "nav-about":"About", "nav-skills":"Skills",
    "nav-projects":"Projects", "nav-contact":"Contact",
    "hero-welcome":"HELLO, WELCOME",
    "hero-title":"Turning ideas into digital solutions.",
    "hero-role":"Software Engineering Student",
    "hero-description":"Technology, creativity and development building new possibilities.",
    "hero-button":"Explore my projects",
    "about-subtitle":"GET TO KNOW MY JOURNEY", "about-title":"About me",
    "about-p1":"I am a Software Engineering student and computer instructor, interested in systems development, technology and cloud computing.",
    "about-p2":"I constantly seek to expand my knowledge of programming, infrastructure, web development and digital solutions.",
    "about-p3":"I believe technology is a tool for transformation, and I am always looking for new challenges and learning opportunities.",
    "skills-subtitle":"TECHNOLOGIES AND KNOWLEDGE", "skills-title":"My Skills",
    "skills-description":"Tools and technologies that are part of my Software Engineering journey.",
    "skill-python":"Programming", "skill-aws":"Cloud computing",
    "skill-terraform":"Infrastructure as Code", "skill-database":"Database",
    "skill-git":"Version control", "skill-web":"Web development",
    "projects-subtitle":"PROFESSIONAL PORTFOLIO", "projects-title":"Featured Projects",
    "projects-description":"Academic projects and practical experiences developed throughout my Software Engineering journey.",
    "project-aws-category":"CLOUD COMPUTING", "project-aws-title":"AWS Infrastructure",
    "project-aws-description":"Building and configuring a cloud architecture using Amazon Web Services, focusing on networking, security and availability.",
    "project-dashboard-category":"WEB DEVELOPMENT", "project-dashboard-title":"Economic Dashboard",
    "project-dashboard-description":"A web application for querying and visualizing economic indicators using Python, Flask and a PostgreSQL database.",
    "project-terraform-category":"AUTOMATION AND DEVOPS", "project-terraform-title":"Infrastructure as Code",
    "project-terraform-description":"Automating infrastructure provisioning with Terraform and GitHub Actions, applying IaC and CI/CD concepts.",
    "project-details-button":"View details",
    "detail-activities-title":"Main activities", "detail-tech-title":"Technologies used",
    "contact-subtitle":"LET'S TALK", "contact-title":"Get in touch",
    "contact-description":"Do you have an opportunity, project or idea? I would be happy to talk with you.",
    "email-description":"Send me a message", "linkedin-description":"Connect with me",
    "github-description":"Explore my projects",
    "footer-description":"Built with dedication and technology.", "back-top":"Back to top ↑"
  }
};

let idiomaAtual = "pt";

function traduzirPagina() {
  const idioma = traducoes[idiomaAtual];
  document.querySelectorAll("[data-i18n]").forEach((elemento) => {
    const chave = elemento.getAttribute("data-i18n");
    if (Object.prototype.hasOwnProperty.call(idioma, chave)) {
      elemento.textContent = idioma[chave];
    }
  });

  const botaoIdioma = document.getElementById("language-btn");
  if (botaoIdioma) {
    botaoIdioma.textContent = idiomaAtual === "pt" ? "EN" : "PT";
    botaoIdioma.setAttribute("aria-label",
      idiomaAtual === "pt" ? "Switch to English" : "Mudar para português");
  }
  document.documentElement.lang = idiomaAtual === "pt" ? "pt-BR" : "en";
}

document.addEventListener("DOMContentLoaded", () => {
  const botaoIdioma = document.getElementById("language-btn");
  if (!botaoIdioma) {
    console.error('Botão de idioma não encontrado. Confira o id="language-btn" no HTML.');
    return;
  }
  botaoIdioma.addEventListener("click", () => {
    idiomaAtual = idiomaAtual === "pt" ? "en" : "pt";
    traduzirPagina();
  });
});
