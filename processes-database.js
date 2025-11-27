// Banco de dados de Processos vinculado aos usuários
const processesDatabase = {
    // Processos dos clientes
    processes: {
        "proc-001": {
            id: "proc-001",
            clientId: "joao-silva",
            assignedLawyer: "gabriela-lawyer",
            type: "trabalhista",
            title: "Reclamação Trabalhista - Horas Extras",
            description: "Processo trabalhista por não pagamento de horas extras e adicional noturno",
            status: "em_andamento",
            priority: "alta",
            court: "Vara do Trabalho de São Paulo",
            judge: "Dra. Patrícia Mendes Alves",
            caseNumber: "1000123-45.2024.5.02.0001",
            startDate: "2024-01-15",
            estimatedEndDate: "2024-08-15",
            currentPhase: "conciliacao",
            phases: {
                protocolo: { status: "concluido", date: "2024-01-15", notes: "Petição protocolada com sucesso" },
                conciliacao: { status: "em_andamento", date: "2024-02-20", notes: "Audiência marcada para 20/02/2024" },
                instrucao: { status: "pendente", date: null, notes: "Aguardando resultado da conciliação" },
                sentenca: { status: "pendente", date: null, notes: "" },
                recurso: { status: "pendente", date: null, notes: "" },
                finalizado: { status: "pendente", date: null, notes: "" }
            },
            documents: [
                { name: "Petição Inicial", type: "pdf", uploadDate: "2024-01-15", size: "2.5MB" },
                { name: "Contrato de Trabalho", type: "pdf", uploadDate: "2024-01-15", size: "1.2MB" },
                { name: "Holerites", type: "pdf", uploadDate: "2024-01-15", size: "3.1MB" }
            ],
            events: [
                { date: "2024-02-20", time: "14:30", type: "audiência", description: "Audiência de Conciliação", location: "Vara do Trabalho de São Paulo" },
                { date: "2024-02-15", time: "10:00", type: "prazo", description: "Prazo para apresentar documentos", location: "Online" }
            ],
            value: "R$ 25.000,00",
            createdAt: "2024-01-15T10:30:00",
            updatedAt: "2024-02-15T14:20:00"
        },

        "proc-002": {
            id: "proc-002",
            clientId: "joao-silva",
            assignedLawyer: "gabriela-lawyer",
            type: "civil",
            title: "Ação de Cobrança - Contrato de Prestação de Serviços",
            description: "Ação para cobrança de serviços não pagos conforme contrato",
            status: "em_andamento",
            priority: "media",
            court: "1ª Vara Cível de São Paulo",
            judge: "Dr. João Silva Santos",
            caseNumber: "1000456-78.2024.8.26.0100",
            startDate: "2024-02-01",
            estimatedEndDate: "2024-12-01",
            currentPhase: "protocolo",
            phases: {
                protocolo: { status: "concluido", date: "2024-02-01", notes: "Petição inicial protocolada" },
                conciliacao: { status: "pendente", date: "2024-03-15", notes: "Audiência de conciliação marcada" },
                defesa: { status: "pendente", date: null, notes: "" },
                instrucao: { status: "pendente", date: null, notes: "" },
                sentenca: { status: "pendente", date: null, notes: "" },
                recurso: { status: "pendente", date: null, notes: "" },
                finalizado: { status: "pendente", date: null, notes: "" }
            },
            documents: [
                { name: "Contrato de Prestação de Serviços", type: "pdf", uploadDate: "2024-02-01", size: "1.8MB" },
                { name: "Notas Fiscais", type: "pdf", uploadDate: "2024-02-01", size: "2.3MB" }
            ],
            events: [
                { date: "2024-03-15", time: "09:00", type: "audiência", description: "Audiência de Conciliação", location: "1ª Vara Cível de São Paulo" }
            ],
            value: "R$ 15.000,00",
            createdAt: "2024-02-01T09:15:00",
            updatedAt: "2024-02-15T16:30:00"
        },

        "proc-003": {
            id: "proc-003",
            clientId: "maria-santos",
            assignedLawyer: "juliana-lawyer",
            type: "familia",
            title: "Divórcio Consensual",
            description: "Processo de divórcio consensual com partilha de bens",
            status: "em_andamento",
            priority: "alta",
            court: "Vara de Família de Mogi das Cruzes",
            judge: "Dr. Roberto Alves Pereira",
            caseNumber: "1000789-01.2024.8.26.0001",
            startDate: "2024-01-20",
            estimatedEndDate: "2024-06-20",
            currentPhase: "conciliacao",
            phases: {
                protocolo: { status: "concluido", date: "2024-01-20", notes: "Petição inicial protocolada" },
                conciliacao: { status: "em_andamento", date: "2024-02-25", notes: "Audiência de conciliação marcada" },
                instrucao: { status: "pendente", date: null, notes: "" },
                sentenca: { status: "pendente", date: null, notes: "" },
                recurso: { status: "pendente", date: null, notes: "" },
                finalizado: { status: "pendente", date: null, notes: "" }
            },
            documents: [
                { name: "Certidão de Casamento", type: "pdf", uploadDate: "2024-01-20", size: "0.8MB" },
                { name: "Documentos dos Bens", type: "pdf", uploadDate: "2024-01-20", size: "4.2MB" }
            ],
            events: [
                { date: "2024-02-25", time: "10:00", type: "audiência", description: "Audiência de Conciliação", location: "Vara de Família de Mogi das Cruzes" }
            ],
            value: "R$ 8.000,00",
            createdAt: "2024-01-20T11:00:00",
            updatedAt: "2024-02-14T09:45:00"
        },

        "proc-004": {
            id: "proc-004",
            clientId: "pedro-costa",
            assignedLawyer: "gabriela-lawyer",
            type: "trabalhista",
            title: "Rescisão Indireta - Assédio Moral",
            description: "Processo por rescisão indireta devido a assédio moral no ambiente de trabalho",
            status: "em_andamento",
            priority: "alta",
            court: "Vara do Trabalho de Guarulhos",
            judge: "Dra. Camila Rodrigues Silva",
            caseNumber: "1000321-54.2024.5.02.0002",
            startDate: "2024-02-10",
            estimatedEndDate: "2024-09-10",
            currentPhase: "protocolo",
            phases: {
                protocolo: { status: "concluido", date: "2024-02-10", notes: "Petição inicial protocolada" },
                conciliacao: { status: "pendente", date: "2024-03-10", notes: "Audiência de conciliação marcada" },
                instrucao: { status: "pendente", date: null, notes: "" },
                sentenca: { status: "pendente", date: null, notes: "" },
                recurso: { status: "pendente", date: null, notes: "" },
                finalizado: { status: "pendente", date: null, notes: "" }
            },
            documents: [
                { name: "Petição Inicial", type: "pdf", uploadDate: "2024-02-10", size: "3.2MB" },
                { name: "Testemunhas", type: "pdf", uploadDate: "2024-02-10", size: "1.5MB" },
                { name: "Comprovantes de Assédio", type: "pdf", uploadDate: "2024-02-10", size: "2.8MB" }
            ],
            events: [
                { date: "2024-03-10", time: "14:00", type: "audiência", description: "Audiência de Conciliação", location: "Vara do Trabalho de Guarulhos" }
            ],
            value: "R$ 35.000,00",
            createdAt: "2024-02-10T14:30:00",
            updatedAt: "2024-02-12T10:15:00"
        },

        "proc-005": {
            id: "proc-005",
            clientId: "ana-oliveira",
            assignedLawyer: "juliana-lawyer",
            type: "consumidor",
            title: "Ação do Consumidor - Produto Defeituoso",
            description: "Ação contra loja por venda de produto defeituoso e recusa de troca",
            status: "em_andamento",
            priority: "media",
            court: "Juizado Especial Cível de São Paulo",
            judge: "Dr. Carlos Eduardo Mendes",
            caseNumber: "1000987-65.2024.8.26.0100",
            startDate: "2024-02-05",
            estimatedEndDate: "2024-08-05",
            currentPhase: "protocolo",
            phases: {
                protocolo: { status: "concluido", date: "2024-02-05", notes: "Petição inicial protocolada" },
                conciliacao: { status: "pendente", date: "2024-03-05", notes: "Audiência de conciliação marcada" },
                instrucao: { status: "pendente", date: null, notes: "" },
                sentenca: { status: "pendente", date: null, notes: "" },
                recurso: { status: "pendente", date: null, notes: "" },
                finalizado: { status: "pendente", date: null, notes: "" }
            },
            documents: [
                { name: "Nota Fiscal", type: "pdf", uploadDate: "2024-02-05", size: "0.5MB" },
                { name: "Fotos do Produto", type: "jpg", uploadDate: "2024-02-05", size: "2.1MB" },
                { name: "Comunicação com a Loja", type: "pdf", uploadDate: "2024-02-05", size: "1.3MB" }
            ],
            events: [
                { date: "2024-03-05", time: "09:30", type: "audiência", description: "Audiência de Conciliação", location: "Juizado Especial Cível de São Paulo" }
            ],
            value: "R$ 5.000,00",
            createdAt: "2024-02-05T16:20:00",
            updatedAt: "2024-02-11T13:40:00"
        },

        "proc-006": {
            id: "proc-006",
            clientId: "carlos-silva",
            assignedLawyer: "gabriela-lawyer",
            type: "trabalhista",
            title: "Reclamação Trabalhista - FGTS e Multas",
            description: "Processo por não recolhimento de FGTS e multas rescisórias",
            status: "em_andamento",
            priority: "alta",
            court: "Vara do Trabalho de Mogi das Cruzes",
            judge: "Dr. Ricardo Oliveira Santos",
            caseNumber: "1000543-21.2024.5.02.0003",
            startDate: "2024-01-25",
            estimatedEndDate: "2024-07-25",
            currentPhase: "conciliacao",
            phases: {
                protocolo: { status: "concluido", date: "2024-01-25", notes: "Petição inicial protocolada" },
                conciliacao: { status: "em_andamento", date: "2024-02-28", notes: "Audiência de conciliação marcada" },
                instrucao: { status: "pendente", date: null, notes: "" },
                sentenca: { status: "pendente", date: null, notes: "" },
                recurso: { status: "pendente", date: null, notes: "" },
                finalizado: { status: "pendente", date: null, notes: "" }
            },
            documents: [
                { name: "Carteira de Trabalho", type: "pdf", uploadDate: "2024-01-25", size: "1.9MB" },
                { name: "Holerites", type: "pdf", uploadDate: "2024-01-25", size: "4.5MB" },
                { name: "Extrato FGTS", type: "pdf", uploadDate: "2024-01-25", size: "0.8MB" }
            ],
            events: [
                { date: "2024-02-28", time: "15:00", type: "audiência", description: "Audiência de Conciliação", location: "Vara do Trabalho de Mogi das Cruzes" }
            ],
            value: "R$ 18.000,00",
            createdAt: "2024-01-25T12:15:00",
            updatedAt: "2024-02-10T08:30:00"
        },

        "proc-007": {
            id: "proc-007",
            clientId: "carlos-silva",
            assignedLawyer: "gabriela-lawyer",
            type: "civil",
            title: "Ação de Cobrança - Consultas Médicas",
            description: "Ação para cobrança de consultas médicas não pagas",
            status: "em_andamento",
            priority: "media",
            court: "2ª Vara Cível de Mogi das Cruzes",
            judge: "Dra. Ana Beatriz Fernandes",
            caseNumber: "1000654-32.2024.8.26.0001",
            startDate: "2024-02-08",
            estimatedEndDate: "2024-11-08",
            currentPhase: "protocolo",
            phases: {
                protocolo: { status: "concluido", date: "2024-02-08", notes: "Petição inicial protocolada" },
                conciliacao: { status: "pendente", date: "2024-03-08", notes: "Audiência de conciliação marcada" },
                defesa: { status: "pendente", date: null, notes: "" },
                instrucao: { status: "pendente", date: null, notes: "" },
                sentenca: { status: "pendente", date: null, notes: "" },
                recurso: { status: "pendente", date: null, notes: "" },
                finalizado: { status: "pendente", date: null, notes: "" }
            },
            documents: [
                { name: "Contratos de Consulta", type: "pdf", uploadDate: "2024-02-08", size: "2.1MB" },
                { name: "Comprovantes de Pagamento", type: "pdf", uploadDate: "2024-02-08", size: "1.7MB" }
            ],
            events: [
                { date: "2024-03-08", time: "11:00", type: "audiência", description: "Audiência de Conciliação", location: "2ª Vara Cível de Mogi das Cruzes" }
            ],
            value: "R$ 12.000,00",
            createdAt: "2024-02-08T15:45:00",
            updatedAt: "2024-02-10T08:30:00"
        }
    },

    // Funções auxiliares
    getProcessById: function(id) {
        return this.processes[id] || null;
    },

    getProcessesByClient: function(clientId) {
        return Object.values(this.processes).filter(process => process.clientId === clientId);
    },

    getProcessesByLawyer: function(lawyerId) {
        return Object.values(this.processes).filter(process => process.assignedLawyer === lawyerId);
    },

    getProcessesByType: function(type) {
        return Object.values(this.processes).filter(process => process.type === type);
    },

    getProcessesByStatus: function(status) {
        return Object.values(this.processes).filter(process => process.status === status);
    },

    getAllProcesses: function() {
        return Object.values(this.processes);
    },

    getProcessStats: function() {
        const allProcesses = this.getAllProcesses();
        return {
            total: allProcesses.length,
            emAndamento: allProcesses.filter(p => p.status === 'em_andamento').length,
            concluidos: allProcesses.filter(p => p.status === 'concluido').length,
            porTipo: {
                trabalhista: allProcesses.filter(p => p.type === 'trabalhista').length,
                civil: allProcesses.filter(p => p.type === 'civil').length,
                penal: allProcesses.filter(p => p.type === 'penal').length,
                familia: allProcesses.filter(p => p.type === 'familia').length,
                consumidor: allProcesses.filter(p => p.type === 'consumidor').length
            }
        };
    },

    getUpcomingEvents: function(days = 7) {
        const allProcesses = this.getAllProcesses();
        const upcomingEvents = [];
        const today = new Date();
        const futureDate = new Date(today.getTime() + (days * 24 * 60 * 60 * 1000));

        allProcesses.forEach(process => {
            process.events.forEach(event => {
                const eventDate = new Date(event.date);
                if (eventDate >= today && eventDate <= futureDate) {
                    upcomingEvents.push({
                        ...event,
                        processId: process.id,
                        processTitle: process.title,
                        clientId: process.clientId,
                        assignedLawyer: process.assignedLawyer
                    });
                }
            });
        });

        return upcomingEvents.sort((a, b) => new Date(a.date) - new Date(b.date));
    },

    updateProcessPhase: function(processId, phase, status, notes = '') {
        const process = this.processes[processId];
        if (process && process.phases[phase]) {
            process.phases[phase].status = status;
            process.phases[phase].date = status === 'concluido' ? new Date().toISOString().split('T')[0] : null;
            process.phases[phase].notes = notes;
            process.updatedAt = new Date().toISOString();
        }
    },

    addProcessEvent: function(processId, event) {
        const process = this.processes[processId];
        if (process) {
            process.events.push(event);
            process.updatedAt = new Date().toISOString();
        }
    }
};

// Exportar para uso global
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { processesDatabase };
}
