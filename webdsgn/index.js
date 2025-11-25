document.addEventListener('DOMContentLoaded', () => {

    // PROJETOS ATUALIZADOS PARA O PERFIL FULL STACK / CLOUD
    const projetos = [{
            id: 1,
            titulo: "E-commerce API RESTful & Microservices",
            descricao: "Backend completo para e-commerce. Utiliza NestJS para microserviços (Catálogo, Usuários, Pedidos). Containerizado com Docker e orquestrado com Docker Compose para simular um ambiente de produção escalável.",
            tecnologias: "NestJS, TypeScript, PostgreSQL, Docker, Redis",
            imagemUrl: "https://via.placeholder.com/600x300/1e1e1e/FF6E40?text=API+Microservices"
        },
        {
            id: 2,
            titulo: "Plataforma de Dashboards em React",
            descricao: "Frontend para visualização de dados em tempo real, consumindo a API de Microservices. Implementação de gerenciamento de estado com Redux Toolkit e estilo profissional com Tailwind CSS.",
            tecnologias: "React, Redux Toolkit, Tailwind CSS, Axios, JWT",
            imagemUrl: "https://via.placeholder.com/600x300/1e1e1e/FF6E40?text=React+Dashboard+UX"
        },
        {
            id: 3,
            titulo: "Pipeline CI/CD com GitHub Actions e AWS",
            descricao: "Demonstração de um pipeline de Integração Contínua/Entrega Contínua (CI/CD). O projeto realiza testes (Jest), constrói imagens Docker e faz o deploy de uma função Lambda simples na AWS após cada push no branch principal.",
            tecnologias: "GitHub Actions, AWS Lambda, Docker, Jest, Python",
            imagemUrl: "https://via.placeholder.com/600x300/1e1e1e/FF6E40?text=AWS+CI/CD+Pipeline"
        }
    ];



    const listaProjetos = document.getElementById('projetos-lista');

    projetos.forEach(projeto => {

        const card = document.createElement('div');
        card.className = 'projeto-card';
        card.dataset.id = projeto.id;

        // Estrutura do card com os novos dados
        card.innerHTML = `
            <h3>${projeto.titulo}</h3>
            <p>Tecnologias: <span>${projeto.tecnologias}</span></p>
        `;

        listaProjetos.appendChild(card);
    });


    // LÓGICA DO MODAL
    const modal = document.getElementById('modal-projeto');
    const modalTitulo = document.getElementById('modal-titulo');
    const modalDescricao = document.getElementById('modal-descricao');
    const modalTecnologias = document.getElementById('modal-tecnologias');
    const modalImagem = document.getElementById('modal-imagem');
    const btnFecharModal = document.querySelector('.modal-fechar');


    listaProjetos.addEventListener('click', (e) => {
        const card = e.target.closest('.projeto-card');
        
        if (!card) return;

        const idProjeto = card.dataset.id;

        const projeto = projetos.find(p => p.id == idProjeto);


        modalTitulo.textContent = projeto.titulo;
        modalDescricao.textContent = projeto.descricao;
        modalTecnologias.textContent = projeto.tecnologias;
        // Atualiza a URL da imagem no modal
        modalImagem.src = projeto.imagemUrl;

        modal.classList.add('ativo');
    });


    btnFecharModal.addEventListener('click', () => {
        modal.classList.remove('ativo');
    });


    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('ativo');
        }
    });


    // VALIDAÇÃO DO FORMULÁRIO (Mantida)
    const form = document.getElementById('form-contato');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        let ehValido = true;


        const nome = document.getElementById('nome');
        const email = document.getElementById('email');
        const mensagem = document.getElementById('mensagem');

        const erroNome = document.getElementById('erro-nome');
        const erroEmail = document.getElementById('erro-email');
        const erroMensagem = document.getElementById('erro-mensagem');


        erroNome.textContent = '';
        erroEmail.textContent = '';
        erroMensagem.textContent = '';


        if (nome.value.trim() === '') {
            erroNome.textContent = 'O campo nome é obrigatório.';
            ehValido = false;
        }


        if (email.value.trim() === '') {
            erroEmail.textContent = 'O campo email é obrigatório.';
            ehValido = false;
        } else if (!email.value.includes('@') || !email.value.includes('.')) {
            erroEmail.textContent = 'Por favor, insira um email válido.';
            ehValido = false;
        }


        if (mensagem.value.trim() === '') {
            erroMensagem.textContent = 'O campo mensagem é obrigatório.';
            ehValido = false;
        }


        if (ehValido) {
            alert('Comando $send executado com sucesso! (Simulação)');
            form.reset();
        }
    });

});