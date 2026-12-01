// Barbearia Elite - Admin JavaScript

document.addEventListener('DOMContentLoaded', function() {

    // Estado do painel
    let adminState = {
        section: 'dashboard',
        agendamentos: [],
        configuracoes: {},
        servicos: []
    };

    // Alternar seções
    document.querySelectorAll('.admin-menu a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            // Remover classe active de todos
            document.querySelectorAll('.admin-menu a').forEach(l => l.classList.remove('active'));
            document.querySelectorAll('.admin-section').forEach(s => s.classList.remove('active'));

            // Adicionar classe active ao clicado
            this.classList.add('active');

            // Mostrar a seção correspondente
            const section = this.getAttribute('data-section');
            document.getElementById(section).classList.add('active');

            adminState.section = section;
        });
    });

    // Carregar configurações
    loadConfiguracoes();

    // Salvar configurações
    document.getElementById('form-config')?.addEventListener('submit', function(e) {
        e.preventDefault();
        salvarConfiguracoes();
    });

    // Função para carregar configurações
    function loadConfiguracoes() {
        const config = localStorage.getItem('barbeariaAdminConfig');
        if (config) {
            adminState.configuracoes = JSON.parse(config);

            // Preencher campos
            document.getElementById('nome-site').value = adminState.configuracoes.nomeSite || 'Barbearia Elite';
            document.getElementById('telefone-site').value = adminState.configuracoes.telefone || '(11) 99999-9999';
            document.getElementById('email-site').value = adminState.configuracoes.email || 'contato@barbeariaelite.com.br';
            document.getElementById('endereco-site').value = adminState.configuracoes.endereco || 'Rua das Flores, 123 - Bairro Jardim, São Paulo - SP';
        }
    }

    // Função para salvar configurações
    function salvarConfiguracoes() {
        const configuracoes = {
            nomeSite: document.getElementById('nome-site').value,
            telefone: document.getElementById('telefone-site').value,
            email: document.getElementById('email-site').value,
            endereco: document.getElementById('endereco-site').value,
            dataAtualizacao: new Date().toISOString()
        };

        adminState.configuracoes = configuracoes;
        localStorage.setItem('barbeariaAdminConfig', JSON.stringify(configuracoes));

        // Feedback visual
        const btnSalvar = document.querySelector('#form-config .btn-save');
        const textoOriginal = btnSalvar.textContent;
        btnSalvar.textContent = 'Salvo com sucesso!';
        btnSalvar.style.background = '#25d366';

        setTimeout(() => {
            btnSalvar.textContent = textoOriginal;
            btnSalvar.style.background = '';
        }, 2000);
    }

    // Função para exportar dados
    window.exportarDados = function() {
        const dados = {
            agendamentos: adminState.agendamentos,
            configuracoes: adminState.configuracoes,
            dataExportacao: new Date().toISOString()
        };

        const blob = new Blob([JSON.stringify(dados, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'barbearia-elite-backup.json';
        a.click();
        URL.revokeObjectURL(url);
    };

    // Função para importar dados
    window.importarDados = function(file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            try {
                const dados = JSON.parse(e.target.result);
                adminState.agendamentos = dados.agendamentos || [];
                adminState.configuracoes = dados.configuracoes || {};

                localStorage.setItem('barbeariaAdminData', JSON.stringify(adminState));

                alert('Dados importados com sucesso!');
            } catch (error) {
                alert('Erro ao importar dados: ' + error.message);
            }
        };
        reader.readAsText(file);
    };

    // Função para limpar cache
    window.limparCache = function() {
        if (confirm('Deseja realmente limpar todos os dados do cache? Esta ação não pode ser desfeita.')) {
            localStorage.removeItem('barbeariaAdminConfig');
            localStorage.removeItem('barbeariaAdminData');
            location.reload();
        }
    };

    // Função para duplicar agendamento
    window.duplicarAgendamento = function(id) {
        const agendamento = adminState.agendamentos.find(a => a.id === id);
        if (agendamento) {
            const novoAgendamento = { ...agendamento, id: 'AG' + Date.now() };
            adminState.agendamentos.push(novoAgendamento);
            alert('Agendamento duplicado com sucesso!');
        }
    };

    // Função para deletar agendamento
    window.deletarAgendamento = function(id) {
        if (confirm('Deseja realmente excluir este agendamento?')) {
            adminState.agendamentos = adminState.agendamentos.filter(a => a.id !== id);
            alert('Agendamento excluído com sucesso!');
        }
    };

    // Inicializar painel
    console.log('Painel administrativo carregado!');
});