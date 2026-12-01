// Barbearia Elite - Script

document.addEventListener('DOMContentLoaded', function() {

    // Menu mobile
    const btnMob = document.querySelector('.btn-mob');
    const navList = document.querySelector('.nav-list');

    if (btnMob && navList) {
        btnMob.addEventListener('click', function() {
            navList.classList.toggle('active');
        });
    }

    // Form de agendamento
    const agendarForm = document.getElementById('agendarForm');
    const paymentSection = document.getElementById('paymentSection');
    const successSection = document.getElementById('successSection');
    const qrCodeContainer = document.getElementById('qrCodeContainer');
    const totalValue = document.getElementById('totalValue');
    const confirmationDetails = document.getElementById('confirmationDetails');
    const confirmarPagamentoBtn = document.getElementById('confirmarPagamento');
    const cancelarPagamentoBtn = document.getElementById('cancelarPagamento');
    const novoAgendamentoBtn = document.getElementById('novoAgendamento');

    // Preços dos serviços
    const precosServicos = {
        'corte-basico': 45.00,
        'highbrow': 85.00,
        'barbe-completa': 60.00,
        'premium': 120.00,
        'hidrato-beard': 55.00,
        'depilacao': 75.00
    };

    // Dados do agendamento temporários
    let dadosAgendamento = {};

    // Função para gerar QR Code PIX
    function gerarQRCodePIX(valor, formaPagamento = 'pix') {
        // Em produção, isso chamaria a API do Banco Central ou um providor de PIX
        // Aqui geramos um placeholder visual
        const html = `
            <div class="qr-placeholder">
                <div class="qr-instruction">
                    <p>QR Code PIX</p>
                    <p>R$ ${valor.toFixed(2).replace('.', ',')}</p>
                    <p class="small">Escaneie com o app do seu banco</p>
                </div>
                <div class="qr-graphic">
                    <svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                        <rect width="200" height="200" fill="#fff" rx="10"/>
                        <rect x="20" y="20" width="80" height="80" fill="#000"/>
                        <rect x="100" y="20" width="80" height="40" fill="#000"/>
                        <rect x="20" y="100" width="40" height="80" fill="#000"/>
                        <rect x="100" y="60" width="80" height="80" fill="#000"/>
                        <rect x="20" y="140" width="80" height="40" fill="#000"/>
                        <rect x="130" y="100" width="40" height="80" fill="#000"/>
                        <circle cx="100" cy="100" r="10" fill="#d4af37"/>
                        <text x="100" y="105" font-size="8" text-anchor="middle" fill="#000">✓</text>
                    </svg>
                </div>
                <div class="qr-details">
                    <p><strong>Chave PIX:</strong> contato@barbeariaelite.com.br</p>
                    <p><strong>Descrição:</strong> Agendamento ${formaPagamento.toUpperCase()}</p>
                </div>
            </div>
        `;
        return html;
    }

    // Função para formatar data
    function formatarData(data) {
        const opcoes = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
        return new Date(data).toLocaleDateString('pt-BR', opcoes);
    }

    // Função para mostrar seção
    function mostrarSecao(secao, esconderAnterior = true) {
        if (esconderAnterior) {
            document.querySelectorAll('.payment-section, .success-section').forEach(s => {
                s.classList.add('hidden');
            });
        }
        secao.classList.remove('hidden');
    }

    // Envio do formulário
    if (agendarForm) {
        agendarForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Capturar dados do formulário
            const nome = document.getElementById('nome').value;
            const telefone = document.getElementById('telefone').value;
            const servico = document.getElementById('servico').value;
            const data = document.getElementById('data').value;
            const hora = document.getElementById('hora').value;
            const observacoes = document.getElementById('observacoes').value;

            // Validação básica
            if (!nome || !telefone || !servico || !data || !hora) {
                alert('Por favor, preencha todos os campos obrigatórios.');
                return;
            }

            // Calcular preço
            const precoServico = precosServicos[servico];
            const total = precoServico || 0;

            // Salvar dados
            dadosAgendamento = {
                nome: nome,
                telefone: telefone,
                servico: servico,
                data: data,
                hora: hora,
                observacoes: observacoes,
                total: total
            };

            // Mostrar seção de pagamento
            totalValue.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
            qrCodeContainer.innerHTML = gerarQRCodePIX(total, 'pix');
            mostrarSecao(paymentSection);

            // Scroll suave para a seção
            paymentSection.scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Confirmar pagamento
    if (confirmarPagamentoBtn) {
        confirmarPagamentoBtn.addEventListener('click', function() {
            // Em produção, verificaria a confirmação do pagamento na API do PIX
            // Por enquanto, simulamos a confirmação

            // Salvar agendamento (em produção, enviaria para o backend)
            const agendamentoSalvo = {
                ...dadosAgendamento,
                id: 'AG' + Date.now(),
                status: 'confirmado',
                dataHoraAgendamento: new Date().toISOString()
            };

            // Mostrar seção de sucesso
            const nomeServico = dadosAgendamento.servico.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
            confirmationDetails.innerHTML = `
                <p><strong>Cliente:</strong> ${dadosAgendamento.nome}</p>
                <p><strong>Serviço:</strong> ${nomeServico}</p>
                <p><strong>Data:</strong> ${formatarData(dadosAgendamento.data)}</p>
                <p><strong>Horário:</strong> ${dadosAgendamento.hora}</p>
                <p><strong>Total pago:</strong> R$ ${dadosAgendamento.total.toFixed(2).replace('.', ',')}</p>
            `;
            mostrarSecao(successSection);

            // Limpar formulário
            if (agendarForm) {
                agendarForm.reset();
            }
        });
    }

    // Cancelar pagamento
    if (cancelarPagamentoBtn) {
        cancelarPagamentoBtn.addEventListener('click', function() {
            if (confirm('Deseja realmente cancelar o agendamento?')) {
                mostrarSecao(agendarForm.closest('.agendar-container'));
            }
        });
    }

    // Novo agendamento
    if (novoAgendamentoBtn) {
        novoAgendamentoBtn.addEventListener('click', function() {
            mostrarSecao(agendarForm.closest('.agendar-container'));
        });
    }

    // Adicionar classe ativa ao link do menu
    const navAnchors = document.querySelectorAll('.nav-list a');
    navAnchors.forEach(anchor => {
        anchor.addEventListener('click', function() {
            navAnchors.forEach(a => a.classList.remove('active'));
            this.classList.add('active');

            // Fechar menu mobile
            if (navList) {
                navList.classList.remove('active');
            }
        });
    });

    // Animações ao rolar
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Aplicar animação a cards
    document.querySelectorAll('.service-card, .contato-item').forEach(card => {
        card.style.opacity = 0;
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });
});

// Função de backup (para painel admin)
function backupDados() {
    const dados = {
        configuracoes: {
            nomeSite: 'Barbearia Elite',
            horarios: {
                segunda: '09:00-19:00',
                quinta: '09:00-19:00',
                sabado: '09:00-17:00'
            },
            servicos: [
                { id: 'corte-basico', nome: 'Corte Básico', preco: 45.00 },
                { id: 'highbrow', nome: 'Highbrow', preco: 85.00 },
                { id: 'barbe-completa', nome: 'Barba Completa', preco: 60.00 },
                { id: 'premium', nome: 'Pacote Premium', preco: 120.00 }
            ],
            contato: {
                endereco: 'Rua das Flores, 123 - Bairro Jardim',
                telefone: '(11) 99999-9999',
                email: 'contato@barbeariaelite.com.br'
            },
            redesSociais: {
                instagram: 'https://instagram.com/barbeariaelite',
                whatsapp: 'https://wa.me/5511999999999'
            }
        },
        agendamentos: []
    };

    localStorage.setItem('barbeariaDados', JSON.stringify(dados));
    console.log('Backup realizado com sucesso!');
}

// Função de restaurar backup
function restaurarDados() {
    const dados = localStorage.getItem('barbeariaDados');
    if (dados) {
        return JSON.parse(dados);
    }
    return null;
}

// Exportar funções para uso global
window.backupDados = backupDados;
window.restaurarDados = restaurarDados;