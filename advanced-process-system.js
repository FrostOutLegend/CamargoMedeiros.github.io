// Sistema Avançado de Gestão de Processos - Integração PJe e Automação
const advancedProcessSystem = {
    // Banco de dados de prazos detalhados por tipo de processo
    detailedDeadlines: {
        trabalhista: {
            name: "Processo Trabalhista",
            deadlines: [
                {
                    id: "distribuicao",
                    name: "Distribuição",
                    description: "Petição inicial distribuída",
                    type: "distribuicao",
                    deadline: 0,
                    unit: "dias",
                    critical: false,
                    notifications: [
                        { type: "advogada", message: "Processo distribuído - Verificar citação" },
                        { type: "cliente", message: "Seu processo foi distribuído na Justiça do Trabalho" }
                    ]
                },
                {
                    id: "citacao",
                    name: "Citação",
                    description: "Citação da empresa reclamada",
                    type: "citacao",
                    deadline: 15,
                    unit: "dias",
                    critical: true,
                    notifications: [
                        { type: "advogada", message: "Verificar citação - Prazo crítico" },
                        { type: "cliente", message: "A empresa foi citada para responder ao processo" }
                    ]
                },
                {
                    id: "contestacao",
                    name: "Contestação",
                    description: "Prazo para contestação da reclamada",
                    type: "contestacao",
                    deadline: 15,
                    unit: "dias",
                    critical: true,
                    notifications: [
                        { type: "advogada", message: "Aguardando contestação da empresa" },
                        { type: "cliente", message: "A empresa tem 15 dias para contestar" }
                    ]
                },
                {
                    id: "audiencia_concilicao",
                    name: "Audiência de Conciliação",
                    description: "Audiência de conciliação designada",
                    type: "audiencia",
                    deadline: 30,
                    unit: "dias",
                    critical: true,
                    notifications: [
                        { type: "advogada", message: "Preparar audiência de conciliação" },
                        { type: "cliente", message: "Audiência de conciliação agendada - Comparecer obrigatoriamente" }
                    ]
                },
                {
                    id: "impugnacao_laudo",
                    name: "Impugnação de Laudo",
                    description: "Prazo para impugnar laudo pericial",
                    type: "impugnacao",
                    deadline: 15,
                    unit: "dias",
                    critical: true,
                    notifications: [
                        { type: "advogada", message: "Verificar necessidade de impugnar laudo pericial" },
                        { type: "cliente", message: "Análise de laudo pericial em andamento" }
                    ]
                },
                {
                    id: "razoes_finais",
                    name: "Razões Finais",
                    description: "Prazo para apresentar razões finais",
                    type: "razoes_finais",
                    deadline: 15,
                    unit: "dias",
                    critical: true,
                    notifications: [
                        { type: "advogada", message: "Preparar razões finais do processo" },
                        { type: "cliente", message: "Processo em fase final - Aguardando sentença" }
                    ]
                },
                {
                    id: "sentenca",
                    name: "Sentença",
                    description: "Prazo para prolação de sentença",
                    type: "sentenca",
                    deadline: 60,
                    unit: "dias",
                    critical: false,
                    notifications: [
                        { type: "advogada", message: "Aguardando sentença do juiz" },
                        { type: "cliente", message: "Processo aguardando decisão judicial" }
                    ]
                },
                {
                    id: "recurso_ordinario",
                    name: "Recurso Ordinário",
                    description: "Prazo para interpor recurso ordinário",
                    type: "recurso",
                    deadline: 8,
                    unit: "dias",
                    critical: true,
                    notifications: [
                        { type: "advogada", message: "URGENTE: Analisar necessidade de recurso ordinário" },
                        { type: "cliente", message: "Análise de recurso em andamento - Prazo crítico" }
                    ]
                },
                {
                    id: "execucao",
                    name: "Execução",
                    description: "Início da fase de execução",
                    type: "execucao",
                    deadline: 0,
                    unit: "dias",
                    critical: false,
                    notifications: [
                        { type: "advogada", message: "Processo em fase de execução" },
                        { type: "cliente", message: "Processo em execução - Aguardando pagamento" }
                    ]
                }
            ]
        },
        civil: {
            name: "Processo Civil",
            deadlines: [
                {
                    id: "distribuicao_civil",
                    name: "Distribuição",
                    description: "Petição inicial distribuída",
                    type: "distribuicao",
                    deadline: 0,
                    unit: "dias",
                    critical: false,
                    notifications: [
                        { type: "advogada", message: "Processo distribuído - Verificar citação" },
                        { type: "cliente", message: "Seu processo foi distribuído na Justiça Cível" }
                    ]
                },
                {
                    id: "citacao_civil",
                    name: "Citação",
                    description: "Citação do réu",
                    type: "citacao",
                    deadline: 30,
                    unit: "dias",
                    critical: true,
                    notifications: [
                        { type: "advogada", message: "Verificar citação - Prazo crítico" },
                        { type: "cliente", message: "O réu foi citado para responder ao processo" }
                    ]
                },
                {
                    id: "contestacao_civil",
                    name: "Contestação",
                    description: "Prazo para contestação",
                    type: "contestacao",
                    deadline: 15,
                    unit: "dias",
                    critical: true,
                    notifications: [
                        { type: "advogada", message: "Aguardando contestação do réu" },
                        { type: "cliente", message: "O réu tem 15 dias para contestar" }
                    ]
                },
                {
                    id: "replica",
                    name: "Réplica",
                    description: "Prazo para apresentar réplica",
                    type: "replica",
                    deadline: 15,
                    unit: "dias",
                    critical: true,
                    notifications: [
                        { type: "advogada", message: "Preparar réplica à contestação" },
                        { type: "cliente", message: "Preparando resposta à contestação" }
                    ]
                },
                {
                    id: "pericia",
                    name: "Perícia",
                    description: "Prazo para perícia técnica",
                    type: "pericia",
                    deadline: 60,
                    unit: "dias",
                    critical: true,
                    notifications: [
                        { type: "advogada", message: "Preparar documentação para perícia" },
                        { type: "cliente", message: "Perícia técnica agendada - Comparecer com documentos" }
                    ]
                },
                {
                    id: "impugnacao_pericia_civil",
                    name: "Impugnação de Perícia",
                    description: "Prazo para impugnar perícia",
                    type: "impugnacao",
                    deadline: 15,
                    unit: "dias",
                    critical: true,
                    notifications: [
                        { type: "advogada", message: "Analisar necessidade de impugnar perícia" },
                        { type: "cliente", message: "Análise de perícia em andamento" }
                    ]
                },
                {
                    id: "alegações_finais",
                    name: "Alegações Finais",
                    description: "Prazo para alegações finais",
                    type: "alegacoes_finais",
                    deadline: 15,
                    unit: "dias",
                    critical: true,
                    notifications: [
                        { type: "advogada", message: "Preparar alegações finais" },
                        { type: "cliente", message: "Processo em fase final" }
                    ]
                },
                {
                    id: "sentenca_civil",
                    name: "Sentença",
                    description: "Prazo para sentença",
                    type: "sentenca",
                    deadline: 90,
                    unit: "dias",
                    critical: false,
                    notifications: [
                        { type: "advogada", message: "Aguardando sentença" },
                        { type: "cliente", message: "Aguardando decisão judicial" }
                    ]
                },
                {
                    id: "apelacao",
                    name: "Apelação",
                    description: "Prazo para apelação",
                    type: "recurso",
                    deadline: 15,
                    unit: "dias",
                    critical: true,
                    notifications: [
                        { type: "advogada", message: "URGENTE: Analisar apelação" },
                        { type: "cliente", message: "Análise de apelação - Prazo crítico" }
                    ]
                }
            ]
        },
        penal: {
            name: "Processo Penal",
            deadlines: [
                {
                    id: "denuncia",
                    name: "Denúncia",
                    description: "Denúncia oferecida pelo MP",
                    type: "denuncia",
                    deadline: 0,
                    unit: "dias",
                    critical: false,
                    notifications: [
                        { type: "advogada", message: "Denúncia oferecida - Analisar defesa" },
                        { type: "cliente", message: "Denúncia oferecida pelo Ministério Público" }
                    ]
                },
                {
                    id: "defesa_previa",
                    name: "Defesa Prévia",
                    description: "Prazo para defesa prévia",
                    type: "defesa_previa",
                    deadline: 10,
                    unit: "dias",
                    critical: true,
                    notifications: [
                        { type: "advogada", message: "URGENTE: Preparar defesa prévia" },
                        { type: "cliente", message: "Preparando defesa - Prazo crítico" }
                    ]
                },
                {
                    id: "citacao_penal",
                    name: "Citação",
                    description: "Citação do acusado",
                    type: "citacao",
                    deadline: 30,
                    unit: "dias",
                    critical: true,
                    notifications: [
                        { type: "advogada", message: "Verificar citação do acusado" },
                        { type: "cliente", message: "Citação realizada - Aguardando defesa" }
                    ]
                },
                {
                    id: "instrucao",
                    name: "Instrução",
                    description: "Fase de instrução criminal",
                    type: "instrucao",
                    deadline: 90,
                    unit: "dias",
                    critical: true,
                    notifications: [
                        { type: "advogada", message: "Preparar fase de instrução" },
                        { type: "cliente", message: "Fase de instrução iniciada" }
                    ]
                },
                {
                    id: "sentenca_penal",
                    name: "Sentença",
                    description: "Prazo para sentença penal",
                    type: "sentenca",
                    deadline: 60,
                    unit: "dias",
                    critical: false,
                    notifications: [
                        { type: "advogada", message: "Aguardando sentença penal" },
                        { type: "cliente", message: "Aguardando decisão judicial" }
                    ]
                },
                {
                    id: "recurso_penal",
                    name: "Recurso",
                    description: "Prazo para recurso criminal",
                    type: "recurso",
                    deadline: 5,
                    unit: "dias",
                    critical: true,
                    notifications: [
                        { type: "advogada", message: "URGENTE: Analisar recurso criminal" },
                        { type: "cliente", message: "Análise de recurso - Prazo crítico" }
                    ]
                }
            ]
        }
    },

    // Sistema de notificações automáticas
    notificationSystem: {
        // Tipos de notificações
        types: {
            email: "email",
            sms: "sms",
            push: "push",
            whatsapp: "whatsapp"
        },

        // Configurações de notificação por prazo
        notificationRules: {
            critical: {
                advance_days: [7, 3, 1],
                channels: ["email", "sms", "whatsapp"],
                urgency: "high"
            },
            normal: {
                advance_days: [7, 1],
                channels: ["email", "push"],
                urgency: "medium"
            },
            low: {
                advance_days: [3],
                channels: ["email"],
                urgency: "low"
            }
        },

        // Templates de mensagens
        messageTemplates: {
            email: {
                subject: "Lembrete de Prazo - Processo {process_number}",
                body: `
                    <h2>Lembrete de Prazo Processual</h2>
                    <p>Olá {client_name},</p>
                    <p>Este é um lembrete sobre o prazo: <strong>{deadline_name}</strong></p>
                    <p><strong>Processo:</strong> {process_number}</p>
                    <p><strong>Prazo:</strong> {deadline_date}</p>
                    <p><strong>Descrição:</strong> {deadline_description}</p>
                    <p>Entre em contato com nossa equipe se tiver dúvidas.</p>
                    <p>Atenciosamente,<br>Medeiros Camargo Advogados</p>
                `
            },
            sms: {
                body: "Lembrete: Prazo {deadline_name} vence em {days_left} dias. Processo {process_number}. Medeiros Camargo"
            },
            whatsapp: {
                body: "🔔 *Lembrete de Prazo*\n\nProcesso: {process_number}\nPrazo: {deadline_name}\nVence em: {days_left} dias\n\nEntre em contato conosco se precisar de esclarecimentos.\n\nMedeiros Camargo Advogados"
            }
        }
    },

    // Sistema de integração PJe
    pjeIntegration: {
        // Estrutura para captura automática de dados
        captureFields: {
            process_info: {
                numero: "process_number",
                classe: "process_class",
                assunto: "subject",
                valor_causa: "cause_value",
                data_distribuicao: "distribution_date",
                juiz: "judge_name",
                vara: "court_name"
            },
            parties: {
                autor: "plaintiff",
                reu: "defendant",
                advogados: "lawyers"
            },
            deadlines: {
                data_publicacao: "publication_date",
                tipo_movimento: "movement_type",
                prazo: "deadline",
                descricao: "description"
            }
        },

        // Mapeamento de movimentos PJe para prazos
        movementMapping: {
            "Distribuição": "distribuicao",
            "Citação": "citacao",
            "Contestação": "contestacao",
            "Réplica": "replica",
            "Audiência": "audiencia",
            "Perícia": "pericia",
            "Sentença": "sentenca",
            "Recurso": "recurso",
            "Execução": "execucao"
        }
    },

    // Sistema de gestão de perícias
    expertiseManagement: {
        types: [
            { id: "contabil", name: "Perícia Contábil", duration: "4-6 horas", documents: ["Documentos contábeis", "Balancetes", "Demonstrativos"] },
            { id: "medica", name: "Perícia Médica", duration: "2-3 horas", documents: ["Prontuários médicos", "Exames", "Relatórios médicos"] },
            { id: "engenharia", name: "Perícia de Engenharia", duration: "6-8 horas", documents: ["Projetos", "Laudos técnicos", "Fotos"] },
            { id: "psicologica", name: "Perícia Psicológica", duration: "3-4 horas", documents: ["Histórico escolar", "Relatórios psicológicos"] }
        ],

        scheduling: {
            timeSlots: ["08:00", "09:00", "10:00", "11:00", "14:00", "15:00", "16:00", "17:00"],
            locations: [
                "Tribunal Regional do Trabalho",
                "Fórum Central",
                "Vara do Trabalho de Mogi das Cruzes",
                "Centro de Perícias"
            ]
        }
    },

    // Funções principais do sistema
    functions: {
        // Calcular próximo prazo baseado no último movimento
        calculateNextDeadline: function(processId, lastMovement) {
            const process = processesDatabase.getProcessById(processId);
            if (!process) return null;

            const deadlineConfig = this.detailedDeadlines[process.type];
            if (!deadlineConfig) return null;

            const movementType = this.pjeIntegration.movementMapping[lastMovement.tipo] || lastMovement.tipo.toLowerCase();
            const deadlineRule = deadlineConfig.deadlines.find(d => d.type === movementType);
            
            if (!deadlineRule) return null;

            const lastDate = new Date(lastMovement.data_publicacao);
            const deadlineDate = new Date(lastDate);
            deadlineDate.setDate(lastDate.getDate() + deadlineRule.deadline);

            return {
                ...deadlineRule,
                calculated_date: deadlineDate,
                process_id: processId,
                based_on: lastMovement
            };
        },

        // Gerar notificações automáticas
        generateNotifications: function(deadline) {
            const process = processesDatabase.getProcessById(deadline.process_id);
            const client = usersDatabase.getUserById(process.clientId);
            const notifications = [];

            const rule = this.notificationSystem.notificationRules[deadline.critical ? 'critical' : 'normal'];
            
            rule.advance_days.forEach(days => {
                const notificationDate = new Date(deadline.calculated_date);
                notificationDate.setDate(notificationDate.getDate() - days);
                
                rule.channels.forEach(channel => {
                    notifications.push({
                        type: channel,
                        recipient: client.email,
                        scheduled_date: notificationDate,
                        template: this.notificationSystem.messageTemplates[channel],
                        data: {
                            client_name: client.name,
                            process_number: process.caseNumber,
                            deadline_name: deadline.name,
                            deadline_description: deadline.description,
                            deadline_date: deadline.calculated_date.toLocaleDateString('pt-BR'),
                            days_left: days
                        }
                    });
                });
            });

            return notifications;
        },

        // Simular captura de dados do PJe
        simulatePJeCapture: function(processNumber) {
            // Simulação de dados capturados do PJe
            return {
                process_info: {
                    numero: processNumber,
                    classe: "Reclamação Trabalhista",
                    assunto: "Horas Extras",
                    valor_causa: "R$ 25.000,00",
                    data_distribuicao: "2024-01-15",
                    juiz: "Dra. Patrícia Mendes Alves",
                    vara: "Vara do Trabalho de São Paulo"
                },
                last_movement: {
                    data_publicacao: "2024-02-15",
                    tipo_movimento: "Contestação",
                    descricao: "Contestação apresentada pela reclamada"
                }
            };
        },

        // Processar captura automática do PJe
        processPJeCapture: function(processNumber) {
            const capturedData = this.simulatePJeCapture(processNumber);
            const process = processesDatabase.getAllProcesses().find(p => p.caseNumber === processNumber);
            
            if (!process) return { error: "Processo não encontrado" };

            // Atualizar informações do processo
            process.judge = capturedData.process_info.juiz;
            process.court = capturedData.process_info.vara;
            process.updatedAt = new Date().toISOString();

            // Calcular próximo prazo
            const nextDeadline = this.calculateNextDeadline(process.id, capturedData.last_movement);
            
            if (nextDeadline) {
                // Gerar notificações
                const notifications = this.generateNotifications(nextDeadline);
                
                return {
                    success: true,
                    process_updated: true,
                    next_deadline: nextDeadline,
                    notifications_scheduled: notifications.length,
                    notifications: notifications
                };
            }

            return { success: true, process_updated: true };
        }
    }
};

// Exportar para uso global
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { advancedProcessSystem };
}
