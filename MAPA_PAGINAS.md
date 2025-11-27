# 📍 MAPA COMPLETO DAS PÁGINAS DO PROJETO

## 🌐 PÁGINAS PÚBLICAS (Site Institucional)

### 1. **index.html** - Página Inicial
   - **Localização**: `/index.html`
   - **Seções**:
     - Navbar (Menu de navegação fixo no topo)
     - Hero Section (Carrossel com 3 slides)
       - Slide 1: Apresentação principal "MEDEIROS CAMARGO"
       - Slide 2: Serviço "HORAS EXTRAS"
       - Slide 3: Serviço "ASSÉDIO MORAL"
     - Botões de navegação (anterior/próximo)
     - Indicadores de slide (dots)

### 2. **sobre.html** - Página Sobre Nós
   - **Localização**: `/sobre.html`
   - **Seções**:
     - Navbar
     - Header Section (título "SOBRE NÓS")
     - Seção Juliana Medeiros
       - Foto/placeholder
       - Informações pessoais
       - OAB/SP
       - Especialidades
     - Seção Gabriela Camargo
       - Foto/placeholder
       - Informações pessoais
       - OAB/SP 521.878
       - Especialidades
     - Seção "Nossos Valores" (3 cards: Ética, Dedicação, Resultado)
     - Footer

### 3. **servicos.html** - Página de Serviços
   - **Localização**: `/servicos.html`
   - **Seções**:
     - Navbar
     - Header Section (título "NOSSOS SERVIÇOS")
     - Card Direito do Trabalho (lista de serviços)
     - Card Direito Civil (lista de serviços)
     - Card Direito Previdenciário (lista de serviços + "Como Funciona?")
     - CTA Section ("PRECISA DE ASSESSORIA JURÍDICA?")
     - Footer

### 4. **contato.html** - Página de Contato
   - **Localização**: `/contato.html`
   - **Seções**:
     - Navbar
     - Header Section (título "ENTRE EM CONTATO")
     - Grid com 2 colunas:
       - Coluna 1: Informações de Contato
         - Telefone
         - E-mail
         - Localização
         - Horário de Funcionamento
         - Redes Sociais
       - Coluna 2: Formulário de Contato
         - Campo Nome
         - Campo Telefone
         - Campo E-mail
         - Campo Assunto (select)
         - Campo Mensagem (textarea)
         - Botão "ENVIAR MENSAGEM"
     - CTA Section ("ATENDIMENTO URGENTE?" com botão WhatsApp)
     - Footer

### 5. **login.html** - Página de Login
   - **Localização**: `/login.html`
   - **Seções**:
     - Navbar
     - Card de Login
       - Ícone de login
       - Título "Acesso ao Sistema"
       - Campo CPF (com máscara)
       - Campo Senha
       - Mensagem de erro (oculta)
       - Botão "Entrar"
       - Link "Esqueci minha senha"
       - Botão "Voltar ao Início"
     - Informações de segurança no rodapé

---

## 🔐 DASHBOARDS (Áreas Restritas)

### 6. **dashboard-cliente-novo.html** - Dashboard do Cliente ⭐ PRINCIPAL
   - **Localização**: `/dashboard-cliente-novo.html`
   - **Acesso**: Após login como cliente
   - **Estrutura Principal**:
     - Navbar superior (com nome do usuário e menu dropdown)
     - Sidebar Menu (menu lateral esquerdo)
     - Main Content (conteúdo principal)

   #### **SEÇÕES DO DASHBOARD:**

   **6.1. Dashboard (Página Inicial)** - `section-dashboard`
      - Hero Section
        - Mensagem "Bem-vindo de volta!"
        - Estatísticas (Processos, Ativos, Concluídos)
      - Cards Grid:
        - **Card "Meus Processos"**
          - Lista de processos recentes
          - Botão "Ver Todos"
        - **Card "Documentos"**
          - Ícone de documentos
          - Botão "Ver Documentos"
        - **Card "Suporte"**
          - Contato WhatsApp
          - Contato Email
          - Botão "Ver Suporte"
        - **Card "Calendário"**
          - Próximos eventos
          - Botão "Ver Calendário"

   **6.2. Processos** - `section-processes`
      - Título: "Meus Processos"
      - Card de Filtros:
        - Buscar Processo (input texto)
        - Área do Direito (select)
        - Status (select)
        - Fase Processual (select)
        - Com Audiência (select)
        - Botão "Limpar Filtros"
        - Contador de resultados
      - Lista de Processos (`processesList`)
        - Cards de processos com informações detalhadas

   **6.3. Documentos** - `section-documents`
      - Título: "Documentos"
      - Card de Busca e Filtros:
        - Buscar documentos (input)
        - Filtro por tipo (select: PDF, Word, Imagem)
      - Lista de Documentos (`documentsList`)

   **6.4. Meu Perfil** - `section-profile`
      - Título: "Meu Perfil"
      - Card com informações do usuário (`userProfile`)

   **6.5. Suporte** - `section-support`
      - Título: "Suporte"
      - Card "Contato Direto"
        - WhatsApp
        - Email
      - Card "Horários"
        - Segunda a Sexta: 08:00 - 18:00
        - Sábado: 08:00 - 12:00
        - Domingo: Fechado

   **6.6. Clientes** - `section-clients`
      - Título: "Clientes"
      - Card informativo sobre clientes relacionados

   **6.7. Calendário** - `section-calendar`
      - Título: "Calendário"
      - Card com calendário visual (`calendarContent`)
      - Lista de eventos futuros

   **6.8. Prazos** - `section-deadlines`
      - Título: "Prazos"
      - Lista de prazos (`deadlinesList`)

   **6.9. Relatórios** - `section-reports`
      - Título: "Relatórios"
      - Card informativo sobre relatórios

   #### **COMPONENTES AUXILIARES:**
   - Floating Action Button (FAB) - botão flutuante de menu
   - Floating Menu - menu flutuante com links rápidos
   - Modal - para exibir detalhes
   - Mini Menu - para listas
   - Detail View - tela de detalhes

   #### **MENU LATERAL (Sidebar):**
   - Processos
   - Clientes
   - Calendário
   - Prazos
   - Relatórios
   - Sair

---

### 7. **dashboard-admin-novo.html** - Dashboard do Administrador
   - **Localização**: `/dashboard-admin-novo.html`
   - **Acesso**: Após login como admin
   - *(Estrutura similar ao dashboard-cliente, mas com permissões administrativas)*

### 8. **dashboard-gerente-novo.html** - Dashboard do Gerente
   - **Localização**: `/dashboard-gerente-novo.html`
   - **Acesso**: Após login como gerente
   - *(Estrutura similar aos outros dashboards, mas com permissões de gerente)*

---

## 📝 ARQUIVOS DE DADOS

### 9. **users-database.js** - Banco de dados de usuários
   - Contém informações dos usuários do sistema

### 10. **processes-database.js** - Banco de dados de processos
   - Contém informações dos processos jurídicos

### 11. **process-journeys.js** - Jornadas de processos
   - Contém fluxos e jornadas dos processos

---

## 🎨 ARQUIVOS DE ESTILO

### 12. **brand.css** - Estilos da marca
   - Cores e estilos globais do projeto

---

## 📋 COMO USAR ESTE MAPA PARA SOLICITAR ALTERAÇÕES

### Exemplo 1: Alterar título da página inicial
```
"Na página index.html, na seção Hero Section, 
alterar o título do Slide 1 de 'MEDEIROS CAMARGO' 
para 'MEDEIROS CAMARGO ADVOGADAS'"
```

### Exemplo 2: Alterar card no dashboard
```
"Na página dashboard-cliente-novo.html, na seção 
Dashboard (section-dashboard), no Card 'Meus Processos', 
alterar o texto do botão de 'Ver Todos' para 'Ver Processos'"
```

### Exemplo 3: Adicionar campo no formulário
```
"Na página contato.html, na seção Formulário de Contato, 
adicionar um novo campo 'CPF' antes do campo 'Telefone'"
```

### Exemplo 4: Alterar cor ou estilo
```
"Na página dashboard-cliente-novo.html, na seção 
Processos (section-processes), alterar a cor de fundo 
do Card de Filtros de branco para cinza claro"
```

---

## 🔍 REFERÊNCIAS RÁPIDAS POR ID ELEMENTOS

### Dashboard Cliente - IDs Principais:
- `section-dashboard` - Seção principal do dashboard
- `section-processes` - Seção de processos
- `section-documents` - Seção de documentos
- `section-profile` - Seção de perfil
- `section-support` - Seção de suporte
- `section-clients` - Seção de clientes
- `section-calendar` - Seção de calendário
- `section-deadlines` - Seção de prazos
- `section-reports` - Seção de relatórios
- `processesList` - Lista de processos
- `documentsList` - Lista de documentos
- `deadlinesList` - Lista de prazos
- `calendarContent` - Conteúdo do calendário
- `userProfile` - Perfil do usuário
- `searchProcesses` - Campo de busca de processos
- `filterProcessArea` - Filtro de área do direito
- `filterProcessStatus` - Filtro de status
- `filterProcessPhase` - Filtro de fase processual

---

## 📞 CONTATOS E INFORMAÇÕES DO SITE

### Informações que aparecem em várias páginas:
- **Telefone**: (11) 99116-3529
- **Email**: contato@medeiroscamargo.com.br
- **Localização**: São Paulo - SP
- **OAB/SP**: 521.878 (Gabriela Camargo)
- **Horário**: Segunda a Sexta: 8h às 18h, Sábado: 8h às 12h

---

**Última atualização**: Janeiro 2025
**Versão do mapa**: 1.0



