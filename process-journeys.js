// Jornadas específicas por tipo de processo
const processJourneys = {
    trabalhista: {
        name: "Processo Trabalhista",
        phases: [
            {
                id: "protocolo_trabalhista",
                title: "Protocolo da Reclamação",
                icon: "📝",
                description: "Inicial do processo trabalhista"
            },
            {
                id: "audiencia_conciliacao_trabalhista", 
                title: "Audiência de Conciliação",
                icon: "🤝",
                description: "Tentativa de acordo (obrigatória)"
            },
            {
                id: "audiencia_instrucao_trabalhista",
                title: "Audiência de Instrução", 
                icon: "⚖️",
                description: "Fase probatória concentrada"
            },
            {
                id: "sentenca",
                title: "Sentença",
                icon: "⚖️", 
                description: "Decisão judicial"
            },
            {
                id: "recurso",
                title: "Recurso para TRT",
                icon: "📄",
                description: "Impugnação"
            },
            {
                id: "finalizado",
                title: "Finalizado",
                icon: "✅",
                description: "Processo concluído"
            }
        ]
    },
    civil: {
        name: "Processo Civil",
        phases: [
            {
                id: "protocolo_civil",
                title: "Protocolo da Petição",
                icon: "📝",
                description: "Inicial do processo civil"
            },
            {
                id: "audiencia_conciliacao_civil",
                title: "Audiência de Conciliação",
                icon: "🤝", 
                description: "Tentativa de acordo (facultativa)"
            },
            {
                id: "fase_probatoria_civil",
                title: "Fase Probatória",
                icon: "📋",
                description: "Produção de provas"
            },
            {
                id: "sentenca",
                title: "Sentença",
                icon: "⚖️",
                description: "Decisão judicial"
            },
            {
                id: "recurso",
                title: "Recurso",
                icon: "📄", 
                description: "Impugnação"
            },
            {
                id: "finalizado",
                title: "Finalizado",
                icon: "✅",
                description: "Processo concluído"
            }
        ]
    },
    penal: {
        name: "Processo Penal",
        phases: [
            {
                id: "inquerito_policial",
                title: "Inquérito Policial",
                icon: "🔍",
                description: "Investigação preliminar"
            },
            {
                id: "denuncia_queixa",
                title: "Denúncia/Queixa-Crime",
                icon: "📋",
                description: "Inicial do processo penal"
            },
            {
                id: "fase_defesa",
                title: "Fase de Defesa",
                icon: "🛡️",
                description: "Defesa prévia"
            },
            {
                id: "instrucao_criminal",
                title: "Instrução Criminal",
                icon: "⚖️",
                description: "Produção de provas"
            },
            {
                id: "sentenca",
                title: "Sentença",
                icon: "⚖️",
                description: "Decisão judicial"
            },
            {
                id: "recurso",
                title: "Recurso",
                icon: "📄",
                description: "Impugnação"
            },
            {
                id: "finalizado",
                title: "Finalizado", 
                icon: "✅",
                description: "Processo concluído"
            }
        ]
    },
    familia: {
        name: "Processo de Família",
        phases: [
            {
                id: "protocolo_familia",
                title: "Protocolo da Petição",
                icon: "📝",
                description: "Inicial do processo"
            },
            {
                id: "audiencia_conciliacao_familia",
                title: "Audiência de Conciliação",
                icon: "🤝",
                description: "Tentativa de acordo"
            },
            {
                id: "instrucao_familia",
                title: "Instrução",
                icon: "⚖️",
                description: "Fase probatória"
            },
            {
                id: "sentenca",
                title: "Sentença",
                icon: "⚖️",
                description: "Decisão judicial"
            },
            {
                id: "recurso",
                title: "Recurso",
                icon: "📄",
                description: "Impugnação"
            },
            {
                id: "finalizado",
                title: "Finalizado",
                icon: "✅",
                description: "Processo concluído"
            }
        ]
    },
    consumidor: {
        name: "Processo do Consumidor",
        phases: [
            {
                id: "protocolo_consumidor",
                title: "Protocolo da Ação",
                icon: "📝",
                description: "Inicial do processo"
            },
            {
                id: "audiencia_conciliacao_consumidor",
                title: "Audiência de Conciliação",
                icon: "🤝",
                description: "Tentativa de acordo"
            },
            {
                id: "instrucao_consumidor",
                title: "Instrução",
                icon: "⚖️",
                description: "Fase probatória"
            },
            {
                id: "sentenca",
                title: "Sentença",
                icon: "⚖️",
                description: "Decisão judicial"
            },
            {
                id: "recurso",
                title: "Recurso",
                icon: "📄",
                description: "Impugnação"
            },
            {
                id: "finalizado",
                title: "Finalizado",
                icon: "✅",
                description: "Processo concluído"
            }
        ]
    }
};

// Dados detalhados das fases específicas
const processPhasesDetails = {
    // TRABALHISTA
    protocolo_trabalhista: {
        title: "Protocolo da Reclamação Trabalhista",
        description: `
            <h3 class="text-lg font-semibold text-gray-900 mb-3">📝 Protocolo da Reclamação</h3>
            <p class="text-gray-700 mb-4">
                No processo trabalhista, esta é a fase inicial onde a reclamação trabalhista é protocolada na Vara do Trabalho competente. 
                O juiz analisa a documentação e verifica se há competência da Justiça do Trabalho.
            </p>
            <div class="bg-blue-50 p-4 rounded-lg mb-4">
                <h4 class="font-semibold text-blue-900 mb-2">Específico do Direito Trabalhista:</h4>
                <ul class="list-disc list-inside text-blue-800 space-y-1">
                    <li>Análise da competência da Vara do Trabalho</li>
                    <li>Verificação dos requisitos da reclamação</li>
                    <li>Concessão ou indeferimento da petição</li>
                    <li>Citação do empregador (réu)</li>
                </ul>
            </div>
            <div class="bg-green-50 p-4 rounded-lg">
                <h4 class="font-semibold text-green-900 mb-2">Status atual:</h4>
                <p class="text-green-800">✅ Concluído em 15/01/2024 - Reclamação deferida e empregador citado</p>
            </div>
        `,
        videoId: "jqWnJqKqGzI"
    },
    audiencia_conciliacao_trabalhista: {
        title: "Audiência de Conciliação Trabalhista",
        description: `
            <h3 class="text-lg font-semibold text-gray-900 mb-3">🤝 Audiência de Conciliação</h3>
            <p class="text-gray-700 mb-4">
                Na Justiça do Trabalho, a audiência de conciliação é obrigatória e acontece antes da instrução. 
                O juiz trabalha como conciliador e tenta resolver o conflito através de acordo.
            </p>
            <div class="bg-yellow-50 p-4 rounded-lg mb-4">
                <h4 class="font-semibold text-yellow-900 mb-2">Características da conciliação trabalhista:</h4>
                <ul class="list-disc list-inside text-yellow-800 space-y-1">
                    <li>Obrigatória em todos os processos</li>
                    <li>Juiz atua como conciliador</li>
                    <li>Possibilidade de acordo total ou parcial</li>
                    <li>Se não houver acordo, vai para instrução</li>
                </ul>
            </div>
            <div class="bg-orange-50 p-4 rounded-lg">
                <h4 class="font-semibold text-orange-900 mb-2">Status atual:</h4>
                <p class="text-orange-800">🔄 Em andamento - Audiência marcada para 20/02/2024</p>
            </div>
        `,
        videoId: "3JZ_D3ELwOQ"
    },
    audiencia_instrucao_trabalhista: {
        title: "Audiência de Instrução Trabalhista",
        description: `
            <h3 class="text-lg font-semibold text-gray-900 mb-3">⚖️ Audiência de Instrução</h3>
            <p class="text-gray-700 mb-4">
                Na Justiça do Trabalho, a audiência de instrução é onde são produzidas todas as provas: 
                depoimentos, documentos, perícias. É uma única audiência concentrada.
            </p>
            <div class="bg-purple-50 p-4 rounded-lg mb-4">
                <h4 class="font-semibold text-purple-900 mb-2">O que acontece na instrução trabalhista:</h4>
                <ul class="list-disc list-inside text-purple-800 space-y-1">
                    <li>Depoimento pessoal das partes</li>
                    <li>Oitiva das testemunhas</li>
                    <li>Produção de documentos</li>
                    <li>Perícias técnicas</li>
                    <li>Alegações finais</li>
                </ul>
            </div>
            <div class="bg-gray-50 p-4 rounded-lg">
                <h4 class="font-semibold text-gray-900 mb-2">Status atual:</h4>
                <p class="text-gray-800">⏳ Aguardando - Será iniciada após a conciliação</p>
            </div>
        `,
        videoId: "6JQm5aSjX6E"
    },

    // CIVIL
    protocolo_civil: {
        title: "Protocolo da Petição Inicial",
        description: `
            <h3 class="text-lg font-semibold text-gray-900 mb-3">📝 Protocolo da Petição Inicial</h3>
            <p class="text-gray-700 mb-4">
                No processo civil, a petição inicial é protocolada no tribunal competente. 
                O juiz analisa se a ação está bem formulada e se há competência do tribunal.
            </p>
            <div class="bg-blue-50 p-4 rounded-lg mb-4">
                <h4 class="font-semibold text-blue-900 mb-2">Específico do Direito Civil:</h4>
                <ul class="list-disc list-inside text-blue-800 space-y-1">
                    <li>Verificação dos requisitos da petição inicial</li>
                    <li>Análise da competência do tribunal</li>
                    <li>Concessão ou indeferimento da ação</li>
                    <li>Citação do réu para contestar</li>
                </ul>
            </div>
            <div class="bg-green-50 p-4 rounded-lg">
                <h4 class="font-semibold text-green-900 mb-2">Status atual:</h4>
                <p class="text-green-800">✅ Concluído em 20/01/2024 - Ação deferida e réu citado</p>
            </div>
        `,
        videoId: "jqWnJqKqGzI"
    },
    audiencia_conciliacao_civil: {
        title: "Audiência de Conciliação/Mediação Civil",
        description: `
            <h3 class="text-lg font-semibold text-gray-900 mb-3">🤝 Audiência de Conciliação</h3>
            <p class="text-gray-700 mb-4">
                No processo civil, a conciliação é facultativa e pode ser feita pelo juiz ou por mediador. 
                O objetivo é resolver o conflito antes da instrução.
            </p>
            <div class="bg-yellow-50 p-4 rounded-lg mb-4">
                <h4 class="font-semibold text-yellow-900 mb-2">Características da conciliação civil:</h4>
                <ul class="list-disc list-inside text-yellow-800 space-y-1">
                    <li>Facultativa (não obrigatória)</li>
                    <li>Pode ser feita por juiz ou mediador</li>
                    <li>Foco na resolução consensual</li>
                    <li>Se não houver acordo, continua o processo</li>
                </ul>
            </div>
            <div class="bg-orange-50 p-4 rounded-lg">
                <h4 class="font-semibold text-orange-900 mb-2">Status atual:</h4>
                <p class="text-orange-800">⏳ Aguardando - Será marcada se necessário</p>
            </div>
        `,
        videoId: "3JZ_D3ELwOQ"
    },
    fase_probatoria_civil: {
        title: "Fase Probatória Civil",
        description: `
            <h3 class="text-lg font-semibold text-gray-900 mb-3">📋 Fase Probatória</h3>
            <p class="text-gray-700 mb-4">
                No processo civil, a fase probatória é mais complexa e pode ter várias audiências. 
                É onde são produzidas todas as provas necessárias para a decisão.
            </p>
            <div class="bg-purple-50 p-4 rounded-lg mb-4">
                <h4 class="font-semibold text-purple-900 mb-2">O que acontece na fase probatória civil:</h4>
                <ul class="list-disc list-inside text-purple-800 space-y-1">
                    <li>Produção de provas documentais</li>
                    <li>Audiências de instrução</li>
                    <li>Depoimentos pessoais</li>
                    <li>Oitiva de testemunhas</li>
                    <li>Perícias técnicas</li>
                    <li>Diligências probatórias</li>
                </ul>
            </div>
            <div class="bg-gray-50 p-4 rounded-lg">
                <h4 class="font-semibold text-gray-900 mb-2">Status atual:</h4>
                <p class="text-gray-800">⏳ Aguardando - Será iniciada após a citação</p>
            </div>
        `,
        videoId: "6JQm5aSjX6E"
    },

    // Fases comuns
    sentenca: {
        title: "Sentença",
        description: `
            <h3 class="text-lg font-semibold text-gray-900 mb-3">⚖️ Sentença Judicial</h3>
            <p class="text-gray-700 mb-4">
                A sentença é a decisão final do juiz sobre o mérito da causa. É o momento em que o magistrado 
                analisa todas as provas e argumentos para decidir quem tem razão.
            </p>
            <div class="bg-indigo-50 p-4 rounded-lg mb-4">
                <h4 class="font-semibold text-indigo-900 mb-2">O que acontece nesta fase:</h4>
                <ul class="list-disc list-inside text-indigo-800 space-y-1">
                    <li>Análise de todas as provas produzidas</li>
                    <li>Aplicação da lei ao caso concreto</li>
                    <li>Decisão sobre o mérito da causa</li>
                    <li>Publicação da sentença</li>
                </ul>
            </div>
            <div class="bg-gray-50 p-4 rounded-lg">
                <h4 class="font-semibold text-gray-900 mb-2">Status atual:</h4>
                <p class="text-gray-800"> irá proferida após a instrução</p>
            </div>
        `,
        videoId: "5qap5aO4i9A"
    },
    recurso: {
        title: "Recurso",
        description: `
            <h3 class="text-lg font-semibold text-gray-900 mb-3">📄 Recursos Judiciais</h3>
            <p class="text-gray-700 mb-4">
                Os recursos são meios de impugnar a decisão judicial. Permitem que uma parte insatisfeita 
                com a sentença possa questionar a decisão em instância superior.
            </p>
            <div class="bg-red-50 p-4 rounded-lg mb-4">
                <h4 class="font-semibold text-red-900 mb-2">Tipos de recursos:</h4>
                <ul class="list-disc list-inside text-red-800 space-y-1">
                    <li>Apelação - para Tribunal de Justiça</li>
                    <li>Recurso Especial - para STJ</li>
                    <li>Recurso Extraordinário - para STF</li>
                    <li>Embargos de Declaração</li>
                </ul>
            </div>
            <div class="bg-gray-50 p-4 rounded-lg">
                <h4 class="font-semibold text-gray-900 mb-2">Status atual:</h4>
                <p class="text-gray-800">⏳ Aguardando - Disponível após a sentença</p>
            </div>
        `,
        videoId: "M8JArN8mgU0"
    },
    finalizado: {
        title: "Processo Finalizado",
        description: `
            <h3 class="text-lg font-semibold text-gray-900 mb-3">✅ Processo Concluído</h3>
            <p class="text-gray-700 mb-4">
                O processo chegou ao fim! Todas as etapas foram cumpridas e a decisão final foi proferida. 
                Agora é o momento de executar a sentença, se necessário.
            </p>
            <div class="bg-green-50 p-4 rounded-lg mb-4">
                <h4 class="font-semibold text-green-900 mb-2">O que acontece agora:</h4>
                <ul class="list-disc list-inside text-green-800 space-y-1">
                    <li>Execução da sentença (se procedente)</li>
                    <li>Cumprimento da decisão judicial</li>
                    <li>Arquivamento definitivo do processo</li>
                    <li>Encerramento do caso</li>
                </ul>
            </div>
            <div class="bg-green-50 p-4 rounded-lg">
                <h4 class="font-semibold text-green-900 mb-2">Status atual:</h4>
                <p class="text-green-800">✅ Processo finalizado em 10/12/2023</p>
            </div>
        `,
        videoId: "jNQXAC9IVRw"
    }
};
