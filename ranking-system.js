// Sistema de Ranking e Produtividade das Advogadas
const rankingSystem = {
    // Pontuação por tipo de peça processual
    pieceScoring: {
        // Peças mais simples - pontuação menor
        "peticao_inicial": {
            name: "Petição Inicial",
            basePoints: 10,
            difficulty: "Fácil",
            description: "Documento inicial do processo"
        },
        "contestacao": {
            name: "Contestação",
            basePoints: 15,
            difficulty: "Médio",
            description: "Resposta à petição inicial"
        },
        "replica": {
            name: "Réplica",
            basePoints: 12,
            difficulty: "Médio",
            description: "Resposta à contestação"
        },
        "embargos": {
            name: "Embargos",
            basePoints: 8,
            difficulty: "Fácil",
            description: "Embargos de declaração"
        },
        
        // Peças intermediárias
        "impugnacao_laudo": {
            name: "Impugnação de Laudo",
            basePoints: 25,
            difficulty: "Difícil",
            description: "Impugnação de laudo pericial"
        },
        "impugnacao_pericia": {
            name: "Impugnação de Perícia",
            basePoints: 20,
            difficulty: "Difícil",
            description: "Impugnação de perícia técnica"
        },
        "alegacoes_finais": {
            name: "Alegações Finais",
            basePoints: 18,
            difficulty: "Médio",
            description: "Argumentos finais do processo"
        },
        "razoes_finais": {
            name: "Razões Finais",
            basePoints: 20,
            difficulty: "Médio",
            description: "Razões finais trabalhistas"
        },
        
        // Peças complexas - pontuação maior
        "recurso_ordinario": {
            name: "Recurso Ordinário",
            basePoints: 35,
            difficulty: "Muito Difícil",
            description: "Recurso ordinário trabalhista"
        },
        "apelacao": {
            name: "Apelação",
            basePoints: 40,
            difficulty: "Muito Difícil",
            description: "Apelação cível"
        },
        "agravo": {
            name: "Agravo",
            basePoints: 30,
            difficulty: "Difícil",
            description: "Agravo de instrumento"
        },
        "mandado_seguranca": {
            name: "Mandado de Segurança",
            basePoints: 35,
            difficulty: "Muito Difícil",
            description: "Mandado de segurança"
        },
        
        // Peças extremamente complexas - pontuação máxima
        "habeas_corpus": {
            name: "Habeas Corpus",
            basePoints: 50,
            difficulty: "Extremamente Difícil",
            description: "Habeas corpus criminal"
        },
        "acao_direta_inconstitucionalidade": {
            name: "ADI",
            basePoints: 60,
            difficulty: "Extremamente Difícil",
            description: "Ação Direta de Inconstitucionalidade"
        },
        "recurso_extraordinario": {
            name: "Recurso Extraordinário",
            basePoints: 55,
            difficulty: "Extremamente Difícil",
            description: "Recurso extraordinário ao STF"
        },
        "recurso_especial": {
            name: "Recurso Especial",
            basePoints: 50,
            difficulty: "Extremamente Difícil",
            description: "Recurso especial ao STJ"
        }
    },

    // Multiplicadores por complexidade do processo
    processTypeMultipliers: {
        "trabalhista": 1.0,
        "civil": 1.2,
        "penal": 1.5,
        "familia": 1.1,
        "consumidor": 1.0,
        "administrativo": 1.3,
        "tributario": 1.4
    },

    // Sistema de ranking
    ranking: {
        // Função para calcular pontuação total de uma advogada
        calculateLawyerScore: function(lawyerId, period = 'month') {
            const lawyer = usersDatabase.getUserById(lawyerId);
            if (!lawyer || lawyer.type !== 'gerente') return 0;

            const pieces = this.getLawyerPieces(lawyerId, period);
            let totalScore = 0;

            pieces.forEach(piece => {
                const pieceConfig = this.pieceScoring[piece.type];
                const processMultiplier = this.processTypeMultipliers[piece.processType] || 1.0;
                
                if (pieceConfig) {
                    totalScore += pieceConfig.basePoints * processMultiplier;
                }
            });

            return Math.round(totalScore);
        },

        // Função para obter peças de uma advogada em um período
        getLawyerPieces: function(lawyerId, period = 'month') {
            const pieces = JSON.parse(localStorage.getItem('lawyerPieces') || '[]');
            const now = new Date();
            let startDate;

            switch(period) {
                case 'week':
                    startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
                    break;
                case 'month':
                    startDate = new Date(now.getFullYear(), now.getMonth(), 1);
                    break;
                case 'year':
                    startDate = new Date(now.getFullYear(), 0, 1);
                    break;
                default:
                    startDate = new Date(now.getFullYear(), now.getMonth(), 1);
            }

            return pieces.filter(piece => 
                piece.lawyerId === lawyerId && 
                new Date(piece.createdAt) >= startDate
            );
        },

        // Função para registrar nova peça
        registerPiece: function(lawyerId, pieceType, processId, processType) {
            const pieces = JSON.parse(localStorage.getItem('lawyerPieces') || '[]');
            
            const newPiece = {
                id: Date.now().toString(),
                lawyerId: lawyerId,
                pieceType: pieceType,
                processId: processId,
                processType: processType,
                createdAt: new Date().toISOString(),
                points: this.pieceScoring[pieceType]?.basePoints || 0
            };

            pieces.push(newPiece);
            localStorage.setItem('lawyerPieces', JSON.stringify(pieces));
            
            return newPiece;
        },

        // Função para obter ranking das advogadas
        getLawyersRanking: function(period = 'month') {
            const lawyers = usersDatabase.getUsersByRole('gerente');
            
            return lawyers.map(lawyer => {
                const score = this.calculateLawyerScore(lawyer.id, period);
                const pieces = this.getLawyerPieces(lawyer.id, period);
                
                return {
                    ...lawyer,
                    score: score,
                    piecesCount: pieces.length,
                    pieces: pieces
                };
            }).sort((a, b) => b.score - a.score);
        },

        // Função para obter estatísticas detalhadas
        getDetailedStats: function(lawyerId, period = 'month') {
            const pieces = this.getLawyerPieces(lawyerId, period);
            const stats = {
                totalPieces: pieces.length,
                totalScore: 0,
                byType: {},
                byDifficulty: {},
                byProcessType: {}
            };

            pieces.forEach(piece => {
                const pieceConfig = this.pieceScoring[piece.pieceType];
                const processMultiplier = this.processTypeMultipliers[piece.processType] || 1.0;
                const points = pieceConfig ? pieceConfig.basePoints * processMultiplier : 0;

                stats.totalScore += points;

                // Por tipo de peça
                if (!stats.byType[piece.pieceType]) {
                    stats.byType[piece.pieceType] = { count: 0, points: 0 };
                }
                stats.byType[piece.pieceType].count++;
                stats.byType[piece.pieceType].points += points;

                // Por dificuldade
                if (pieceConfig) {
                    const difficulty = pieceConfig.difficulty;
                    if (!stats.byDifficulty[difficulty]) {
                        stats.byDifficulty[difficulty] = { count: 0, points: 0 };
                    }
                    stats.byDifficulty[difficulty].count++;
                    stats.byDifficulty[difficulty].points += points;
                }

                // Por tipo de processo
                if (!stats.byProcessType[piece.processType]) {
                    stats.byProcessType[piece.processType] = { count: 0, points: 0 };
                }
                stats.byProcessType[piece.processType].count++;
                stats.byProcessType[piece.processType].points += points;
            });

            stats.totalScore = Math.round(stats.totalScore);
            return stats;
        }
    }
};

// Exportar para uso global
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { rankingSystem };
}

