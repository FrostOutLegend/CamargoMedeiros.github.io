# 🗺️ GUIA VISUAL RÁPIDO - MAPA DE PÁGINAS

## 📂 ESTRUTURA COMPLETA DO PROJETO

```
MedeirosCamargo/
│
├── 🌐 PÁGINAS PÚBLICAS
│   ├── index.html ...................... Página inicial (carrossel)
│   ├── sobre.html ...................... Sobre nós (Juliana e Gabriela)
│   ├── servicos.html ................... Serviços oferecidos
│   ├── contato.html .................... Formulário de contato
│   └── login.html ...................... Tela de login
│
├── 🔐 DASHBOARDS (ÁREAS RESTRITAS)
│   ├── dashboard-cliente-novo.html ..... ⭐ Dashboard do Cliente (PRINCIPAL)
│   ├── dashboard-admin-novo.html ....... Dashboard do Admin
│   └── dashboard-gerente-novo.html ..... Dashboard do Gerente
│
└── 📦 ARQUIVOS DE DADOS
    ├── users-database.js ............... Usuários do sistema
    ├── processes-database.js ............ Processos jurídicos
    └── process-journeys.js ............. Jornadas dos processos
```

---

## 🎯 DASHBOARD CLIENTE - SEÇÕES DETALHADAS

### 📍 Navegação Principal
```
┌─────────────────────────────────────────┐
│  NAVBAR (topo)                           │
│  [Logo] [Nome Usuário ▼] [Menu]         │
└─────────────────────────────────────────┘
┌──────────┬──────────────────────────────┐
│ SIDEBAR  │  MAIN CONTENT                │
│          │                              │
│ ⚖️ Proc. │  ┌────────────────────────┐ │
│ 👥 Clien.│  │  DASHBOARD             │ │
│ 📅 Calen.│  │  (Página Inicial)      │ │
│ ⏰ Prazos│  │                        │ │
│ 📊 Relat.│  │  ┌────┐ ┌────┐        │ │
│ 🚪 Sair  │  │  │Proc│ │Doc │        │ │
│          │  │  └────┘ └────┘        │ │
│          │  │  ┌────┐ ┌────┐        │ │
│          │  │  │Supt│ │Cal │        │ │
│          │  │  └────┘ └────┘        │ │
│          │  └────────────────────────┘ │
│          │                              │
│          │  ┌────────────────────────┐ │
│          │  │  PROCESSOS             │ │
│          │  │  [Filtros]            │ │
│          │  │  [Lista de processos] │ │
│          │  └────────────────────────┘ │
│          │                              │
│          │  ┌────────────────────────┐ │
│          │  │  DOCUMENTOS            │ │
│          │  │  [Busca]               │ │
│          │  │  [Lista de docs]      │ │
│          │  └────────────────────────┘ │
│          │                              │
│          │  ... outras seções ...      │
└──────────┴──────────────────────────────┘
```

---

## 📋 LISTA COMPLETA DE SEÇÕES DO DASHBOARD CLIENTE

### 1️⃣ **Dashboard** (`section-dashboard`)
   └─ Página inicial com cards de resumo

### 2️⃣ **Processos** (`section-processes`)
   ├─ Filtros de busca
   └─ Lista de processos

### 3️⃣ **Documentos** (`section-documents`)
   ├─ Busca de documentos
   └─ Lista de documentos

### 4️⃣ **Meu Perfil** (`section-profile`)
   └─ Informações do usuário

### 5️⃣ **Suporte** (`section-support`)
   ├─ Contato WhatsApp
   ├─ Contato Email
   └─ Horários de atendimento

### 6️⃣ **Clientes** (`section-clients`)
   └─ Informações sobre clientes

### 7️⃣ **Calendário** (`section-calendar`)
   └─ Visualização de eventos e audiências

### 8️⃣ **Prazos** (`section-deadlines`)
   └─ Lista de prazos pendentes

### 9️⃣ **Relatórios** (`section-reports`)
   └─ Relatórios e estatísticas

---

## 💡 EXEMPLOS DE SOLICITAÇÕES DE ALTERAÇÃO

### ✅ EXEMPLO CORRETO 1:
```
"Na página dashboard-cliente-novo.html, 
seção Processos (section-processes), 
no Card de Filtros, alterar o label 
'Área do Direito' para 'Tipo de Processo'"
```

### ✅ EXEMPLO CORRETO 2:
```
"Na página contato.html, seção Formulário de Contato, 
adicionar validação de CPF no campo Telefone"
```

### ✅ EXEMPLO CORRETO 3:
```
"Na página dashboard-cliente-novo.html, 
seção Dashboard (section-dashboard), 
no Card 'Meus Processos', aumentar o tamanho 
da fonte do título para 20px"
```

### ✅ EXEMPLO CORRETO 4:
```
"Na página sobre.html, seção Juliana Medeiros, 
alterar o número da OAB de 'XXX.XXX' para '123.456'"
```

---

## 🔑 PALAVRAS-CHAVE PARA BUSCAR ELEMENTOS

### Páginas:
- `index.html` - Página inicial
- `sobre.html` - Sobre nós
- `servicos.html` - Serviços
- `contato.html` - Contato
- `login.html` - Login
- `dashboard-cliente-novo.html` - Dashboard cliente

### Seções (IDs):
- `section-dashboard` - Dashboard inicial
- `section-processes` - Processos
- `section-documents` - Documentos
- `section-profile` - Perfil
- `section-support` - Suporte
- `section-clients` - Clientes
- `section-calendar` - Calendário
- `section-deadlines` - Prazos
- `section-reports` - Relatórios

### Elementos específicos:
- `processesList` - Lista de processos
- `documentsList` - Lista de documentos
- `deadlinesList` - Lista de prazos
- `calendarContent` - Conteúdo do calendário
- `userProfile` - Perfil do usuário
- `searchProcesses` - Busca de processos

---

## 📝 FORMATO RECOMENDADO PARA PEDIR ALTERAÇÕES

```
📄 PÁGINA: [nome-do-arquivo.html]
📍 SEÇÃO: [nome-da-seção ou ID]
🎯 ELEMENTO: [descrição do elemento]
✏️ ALTERAÇÃO: [o que você quer mudar]
```

### Exemplo completo:
```
📄 PÁGINA: dashboard-cliente-novo.html
📍 SEÇÃO: section-processes (Processos)
🎯 ELEMENTO: Card de Filtros, campo "Buscar Processo"
✏️ ALTERAÇÃO: Alterar placeholder de "Buscar por título ou número..." 
              para "Digite o número do processo ou nome..."
```

---

## 🎨 CORES E ESTILOS DO PROJETO

### Cores principais:
- **Dourado**: `#D4AF37` / `#C8A34D`
- **Dourado claro**: `#E9D8A6` / `#F4E4BC`
- **Rosa**: `#E91E63`
- **Preto**: `#1a1a1a`
- **Cinza**: Variações de `#fafafa` a `#171717`

### Variáveis CSS:
- `--primary`: #D4AF37 (dourado)
- `--primary-dark`: #B8941F
- `--primary-light`: #F4E4BC
- `--accent`: #E91E63 (rosa)
- `--success`: #10b981 (verde)
- `--warning`: #f59e0b (laranja)
- `--danger`: #ef4444 (vermelho)

---

## 📱 RESPONSIVIDADE

Todas as páginas são responsivas e incluem:
- Breakpoints para mobile (`sm`, `md`, `lg`)
- Menu adaptativo (sidebar no desktop, menu flutuante no mobile)
- Grid responsivo para cards

---

**Use este mapa como referência para pedir alterações específicas!**



