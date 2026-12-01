# Barbearia Elite

Site de barbearia com agendamento online e pagamento via PIX

## 🎯 Funcionalidades

### 💈 Site Principal (index.html)
- **Design moderno** com tema preto, cinza e dourado
- **Agendamento online** com formulário intuitivo
- **Pagamento via PIX** com QR Code integrado
- **Redes sociais** conectadas (Instagram e WhatsApp)
- **Responsivo** para dispositivos mobile e desktop

### ⚙️ Painel Administrativo (admin.html)
- Dashboard com estatísticas
- Gerenciamento de agendamentos
- Edição de serviços e preços
- Configurações do site
- Atualização de redes sociais

## 🚀 Tecnologias Utilizadas

- **HTML5** - Estrutura semântica
- **CSS3** - Design com variáveis e gradientes
- **JavaScript** - Funcionalidades interativas
- **Google Fonts** - Tipografia Poppins e Roboto Slab
- **Unsplash** - Imagens de alta qualidade

## 📁 Estrutura de Arquivos

```
barbearia/
├── index.html          # Página principal do site
├── admin.html          # Painel administrativo
├── admin.js            # JavaScript do painel admin
├── script.js           # JavaScript do site (agendamento e PIX)
├── styles.css          # Estilos CSS (tema preto/cinza/dourado)
├── config.json         # Configurações do painel e serviços
├── thankyou.html       # Página de confirmação de agendamento
├── README.md           # Documentação
├── backup.ps1            # Script de backup PowerShell
└── assets/             # Diretório para imagens e recursos
```

## 🔧 Configuração

### Como Usar

1. **Abra `index.html`** no navegador para o site público
2. **Acesse `admin.html`** para o painel administrativo

### Configurações do Site

Edite os seguintes arquivos conforme necessário:

| Arquivo | O que alterar |
|---------|---------------|
| `index.html` | Textos, preços, imagens |
| `config.json` | Dados de contato, horários, serviços |
| `styles.css` | Cores e temas |
| `admin.html` | Layouts do painel admin |

### Configurações Iniciais

1. Abra o arquivo `config.json`
2. Atualize os dados:
   - Nome da barbearia
   - Endereço completo
   - Telefone e e-mail
   - Links das redes sociais
   - Preços dos serviços
   - Horários de funcionamento

### Acesso ao Painel Admin

Acesse `admin.html` no navegador para:
- Visualizar todos os agendamentos
- Editar informações do site
- Gerenciar serviços
- Atualizar redes sociais

## 💳 Integração PIX

O sistema gera QR Codes para pagamento via PIX com:
- Valor total calculado automaticamente
- Chave PIX configurável
- Interface amigável para escaneamento

> **Nota:** Para produção real, é necessário integrar com uma API de geração de PIX (como daeferpay, geradorpix.com.br ou API bancária)

## 🛠️ Personalização

### Alterar Cores
As cores são definidas em `:root` no CSS:
```css
--preto: #1a1a1a;
--preto-escuro: #0f0f0f;
--cinza-claro: #8a8a8a;
--cinza-medio: #5a5a5a;
--dourado: #d4af37;
--dourado-claro: #e6c266;
--branco: #ffffff;
```

### Adicionar/Remover Serviços
1. Edite a seção de serviços em `index.html`
2. Atualize o objeto `precosServicos` em `script.js`
3. Adicione ao painel admin em `admin.html`

## 📱 Responsividade

O site é totalmente responsivo e se adapta a:
- Desktop (1200px+)
- Laptop (768px - 1200px)
- Mobile (até 767px)

## 🔐 Segurança

Para produção, recomenda-se:
- Adicionar autenticação ao painel admin
- Validar dados do formulário no backend
- Integrar com webhook de confirmação de pagamento PIX
- Implementar CDN para recursos estáticos

## 📄 Licença

Desenvolvido para fins educacionais e comerciais. Livre para modificação e uso.

## 🤝 Suporte

Para dúvidas ou sugestões:
- Instagram: @barbeariaelite
- WhatsApp: (11) 99999-9999
- E-mail: contato@barbeariaelite.com.br