// Banco de dados de Tribunais, Fóruns e Varas
const tribunalsDatabase = {
    // Tribunais de Justiça do Trabalho
    trt2: {
        name: "Tribunal Regional do Trabalho da 2ª Região",
        type: "Tribunal",
        address: "Rua da Consolação, 1.476 - Consolação, São Paulo - SP, 01302-001",
        phone: "(11) 3514-4000",
        email: "contato@trt2.jus.br",
        website: "https://www.trt2.jus.br",
        workingHours: {
            monday: "08:00 - 18:00",
            tuesday: "08:00 - 18:00",
            wednesday: "08:00 - 18:00",
            thursday: "08:00 - 18:00",
            friday: "08:00 - 18:00",
            saturday: "Fechado",
            sunday: "Fechado"
        },
        jurisdiction: ["São Paulo", "Mogi das Cruzes", "Guarulhos", "Santo André", "São Bernardo do Campo"],
        services: ["Recursos", "Processos Digitais", "Consulta Processual", "Peticionamento Eletrônico"]
    },

    // Fóruns de São Paulo
    forums: {
        "forum-central-sp": {
            name: "Fórum Central de São Paulo",
            type: "Fórum",
            address: "Praça da Sé, s/n - Sé, São Paulo - SP, 01001-000",
            phone: "(11) 2171-4000",
            workingHours: {
                monday: "09:00 - 18:00",
                tuesday: "09:00 - 18:00",
                wednesday: "09:00 - 18:00",
                thursday: "09:00 - 18:00",
                friday: "09:00 - 18:00",
                saturday: "Fechado",
                sunday: "Fechado"
            },
            varas: [
                {
                    id: "vara-civil-central-01",
                    name: "1ª Vara Cível",
                    judge: "Dr. João Silva Santos",
                    phone: "(11) 2171-4001",
                    specialties: ["Direito Civil", "Contratos", "Responsabilidade Civil"]
                },
                {
                    id: "vara-civil-central-02", 
                    name: "2ª Vara Cível",
                    judge: "Dra. Maria Oliveira Costa",
                    phone: "(11) 2171-4002",
                    specialties: ["Direito Civil", "Família", "Sucessões"]
                },
                {
                    id: "vara-criminal-central-01",
                    name: "1ª Vara Criminal",
                    judge: "Dr. Pedro Rodrigues Lima",
                    phone: "(11) 2171-4003",
                    specialties: ["Direito Penal", "Crimes contra o Patrimônio"]
                }
            ]
        },

        "forum-mogi-cruzes": {
            name: "Fórum de Mogi das Cruzes",
            type: "Fórum",
            address: "Rua Dr. Deodato Wertheimer, 1.000 - Centro, Mogi das Cruzes - SP, 08780-900",
            phone: "(11) 4798-9000",
            workingHours: {
                monday: "08:00 - 17:00",
                tuesday: "08:00 - 17:00", 
                wednesday: "08:00 - 17:00",
                thursday: "08:00 - 17:00",
                friday: "08:00 - 17:00",
                saturday: "Fechado",
                sunday: "Fechado"
            },
            varas: [
                {
                    id: "vara-civil-mogi-01",
                    name: "1ª Vara Cível",
                    judge: "Dra. Ana Beatriz Fernandes",
                    phone: "(11) 4798-9001",
                    specialties: ["Direito Civil", "Contratos", "Responsabilidade Civil"]
                },
                {
                    id: "vara-civil-mogi-02",
                    name: "2ª Vara Cível", 
                    judge: "Dr. Carlos Eduardo Mendes",
                    phone: "(11) 4798-9002",
                    specialties: ["Direito Civil", "Família", "Sucessões"]
                },
                {
                    id: "vara-criminal-mogi-01",
                    name: "1ª Vara Criminal",
                    judge: "Dra. Fernanda Rocha Silva",
                    phone: "(11) 4798-9003",
                    specialties: ["Direito Penal", "Crimes contra a Vida"]
                },
                {
                    id: "vara-familia-mogi-01",
                    name: "Vara de Família",
                    judge: "Dr. Roberto Alves Pereira",
                    phone: "(11) 4798-9004",
                    specialties: ["Direito de Família", "Divórcio", "Guarda de Menores"]
                }
            ]
        },

        "forum-guarulhos": {
            name: "Fórum de Guarulhos",
            type: "Fórum",
            address: "Rua João Gonçalves, 1.500 - Centro, Guarulhos - SP, 07010-100",
            phone: "(11) 2462-5000",
            workingHours: {
                monday: "08:00 - 17:00",
                tuesday: "08:00 - 17:00",
                wednesday: "08:00 - 17:00", 
                thursday: "08:00 - 17:00",
                friday: "08:00 - 17:00",
                saturday: "Fechado",
                sunday: "Fechado"
            },
            varas: [
                {
                    id: "vara-civil-guarulhos-01",
                    name: "1ª Vara Cível",
                    judge: "Dra. Juliana Santos Rodrigues",
                    phone: "(11) 2462-5001",
                    specialties: ["Direito Civil", "Contratos"]
                },
                {
                    id: "vara-criminal-guarulhos-01",
                    name: "1ª Vara Criminal",
                    judge: "Dr. Marcos Antonio Ferreira",
                    phone: "(11) 2462-7565",
                    specialties: ["Direito Penal", "Crimes contra o Patrimônio"]
                }
            ]
        }
    },

    // Varas do Trabalho
    workCourts: {
        "vara-trabalho-sp-central": {
            name: "Vara do Trabalho de São Paulo - Central",
            type: "Vara do Trabalho",
            address: "Rua da Consolação, 1.476 - Consolação, São Paulo - SP, 01302-001",
            phone: "(11) 3514-4000",
            judge: "Dra. Patrícia Mendes Alves",
            specialties: ["Direito do Trabalho", "Horas Extras", "Rescisão", "FGTS"],
            workingHours: {
                monday: "08:00 - 18:00",
                tuesday: "08:00 - 18:00",
                wednesday: "08:00 - 18:00",
                thursday: "08:00 - 18:00",
                friday: "08:00 - 18:00",
                saturday: "Fechado",
                sunday: "Fechado"
            }
        },

        "vara-trabalho-mogi": {
            name: "Vara do Trabalho de Mogi das Cruzes",
            type: "Vara do Trabalho",
            address: "Rua Dr. Deodato Wertheimer, 1.000 - Centro, Mogi das Cruzes - SP, 08780-900",
            phone: "(11) 4798-9000",
            judge: "Dr. Ricardo Oliveira Santos",
            specialties: ["Direito do Trabalho", "Horas Extras", "Rescisão", "FGTS", "Assédio Moral"],
            workingHours: {
                monday: "08:00 - 17:00",
                tuesday: "08:00 - 17:00",
                wednesday: "08:00 - 17:00",
                thursday: "08:00 - 17:00",
                friday: "08:00 - 17:00",
                saturday: "Fechado",
                sunday: "Fechado"
            }
        },

        "vara-trabalho-guarulhos": {
            name: "Vara do Trabalho de Guarulhos",
            type: "Vara do Trabalho",
            address: "Rua João Gonçalves, 1.500 - Centro, Guarulhos - SP, 07010-100",
            phone: "(11) 2462-5000",
            judge: "Dra. Camila Rodrigues Silva",
            specialties: ["Direito do Trabalho", "Horas Extras", "Rescisão", "FGTS"],
            workingHours: {
                monday: "08:00 - 17:00",
                tuesday: "08:00 - 17:00",
                wednesday: "08:00 - 17:00",
                thursday: "08:00 - 17:00",
                friday: "08:00 - 17:00",
                saturday: "Fechado",
                sunday: "Fechado"
            }
        }
    },

    // Tribunais Superiores
    superiorCourts: {
        tst: {
            name: "Tribunal Superior do Trabalho",
            type: "Tribunal Superior",
            address: "SAFS Quadra 8, Lotes 1/4 - Asa Sul, Brasília - DF, 70095-900",
            phone: "(61) 3043-4000",
            email: "tst@tst.jus.br",
            website: "https://www.tst.jus.br",
            workingHours: {
                monday: "08:00 - 18:00",
                tuesday: "08:00 - 18:00",
                wednesday: "08:00 - 18:00",
                thursday: "08:00 - 18:00",
                friday: "08:00 - 18:00",
                saturday: "Fechado",
                sunday: "Fechado"
            },
            services: ["Recursos de Revista", "Agravo de Instrumento", "Embargos", "Consultas Processuais"]
        },

        stj: {
            name: "Superior Tribunal de Justiça",
            type: "Tribunal Superior",
            address: "SAFS Quadra 6, Lotes 1/3 - Asa Sul, Brasília - DF, 70095-900",
            phone: "(61) 3319-4000",
            email: "stj@stj.jus.br",
            website: "https://www.stj.jus.br",
            workingHours: {
                monday: "08:00 - 18:00",
                tuesday: "08:00 - 18:00",
                wednesday: "08:00 - 18:00",
                thursday: "08:00 - 18:00",
                friday: "08:00 - 18:00",
                saturday: "Fechado",
                sunday: "Fechado"
            },
            services: ["Recursos Especiais", "Recursos Ordinários", "Habeas Corpus", "Mandado de Segurança"]
        },

        stf: {
            name: "Supremo Tribunal Federal",
            type: "Tribunal Superior",
            address: "Praça dos Três Poderes - Brasília - DF, 70175-900",
            phone: "(61) 3217-4000",
            email: "stf@stf.jus.br",
            website: "https://www.stf.jus.br",
            workingHours: {
                monday: "08:00 - 18:00",
                tuesday: "08:00 - 18:00",
                wednesday: "08:00 - 18:00",
                thursday: "08:00 - 18:00",
                friday: "08:00 - 18:00",
                saturday: "Fechado",
                sunday: "Fechado"
            },
            services: ["Recursos Extraordinários", "ADI", "ADC", "ADPF", "Habeas Corpus"]
        }
    },

    // Defensoria Pública
    publicDefenders: {
        "defensoria-sp": {
            name: "Defensoria Pública do Estado de São Paulo",
            type: "Defensoria Pública",
            address: "Rua Boa Vista, 60 - Centro, São Paulo - SP, 01014-000",
            phone: "(11) 3105-5799",
            email: "contato@defensoria.sp.gov.br",
            website: "https://www.defensoria.sp.gov.br",
            workingHours: {
                monday: "08:00 - 17:00",
                tuesday: "08:00 - 17:00",
                wednesday: "08:00 - 17:00",
                thursday: "08:00 - 17:00",
                friday: "08:00 - 17:00",
                saturday: "Fechado",
                sunday: "Fechado"
            },
            services: ["Assistência Jurídica Gratuita", "Defensoria Criminal", "Defensoria Cível", "Defensoria da Família"]
        },

        "defensoria-mogi": {
            name: "Defensoria Pública de Mogi das Cruzes",
            type: "Defensoria Pública",
            address: "Rua Dr. Deodato Wertheimer, 1.000 - Centro, Mogi das Cruzes - SP, 08780-900",
            phone: "(11) 4798-9000",
            workingHours: {
                monday: "08:00 - 17:00",
                tuesday: "08:00 - 17:00",
                wednesday: "08:00 - 17:00",
                thursday: "08:00 - 17:00",
                friday: "08:00 - 17:00",
                saturday: "Fechado",
                sunday: "Fechado"
            },
            services: ["Assistência Jurídica Gratuita", "Defensoria Criminal", "Defensoria Cível"]
        }
    },

    // Ministério Público
    publicProsecutors: {
        "mp-sp": {
            name: "Ministério Público do Estado de São Paulo",
            type: "Ministério Público",
            address: "Rua Riachuelo, 115 - Centro, São Paulo - SP, 01007-904",
            phone: "(11) 3119-9000",
            email: "contato@mpsp.mp.br",
            website: "https://www.mpsp.mp.br",
            workingHours: {
                monday: "08:00 - 17:00",
                tuesday: "08:00 - 17:00",
                wednesday: "08:00 - 17:00",
                thursday: "08:00 - 17:00",
                friday: "08:00 - 17:00",
                saturday: "Fechado",
                sunday: "Fechado"
            },
            services: ["Promotoria Criminal", "Promotoria Cível", "Promotoria da Infância", "Promotoria do Consumidor"]
        },

        "mp-mogi": {
            name: "Ministério Público de Mogi das Cruzes",
            type: "Ministério Público",
            address: "Rua Dr. Deodato Wertheimer, 1.000 - Centro, Mogi das Cruzes - SP, 08780-900",
            phone: "(11) 4798-9000",
            workingHours: {
                monday: "08:00 - 17:00",
                tuesday: "08:00 - 17:00",
                wednesday: "08:00 - 17:00",
                thursday: "08:00 - 17:00",
                friday: "08:00 - 17:00",
                saturday: "Fechado",
                sunday: "Fechado"
            },
            services: ["Promotoria Criminal", "Promotoria Cível", "Promotoria da Infância"]
        }
    },

    // Funções auxiliares
    getTribunalByType: function(type) {
        const results = [];
        
        if (type === "trabalho") {
            Object.values(this.workCourts).forEach(court => results.push(court));
        } else if (type === "civil") {
            Object.values(this.forums).forEach(forum => {
                forum.varas.forEach(vara => {
                    if (vara.specialties.includes("Direito Civil")) {
                        results.push({
                            ...vara,
                            forum: forum.name,
                            address: forum.address,
                            phone: forum.phone
                        });
                    }
                });
            });
        } else if (type === "criminal") {
            Object.values(this.forums).forEach(forum => {
                forum.varas.forEach(vara => {
                    if (vara.specialties.includes("Direito Penal")) {
                        results.push({
                            ...vara,
                            forum: forum.name,
                            address: forum.address,
                            phone: forum.phone
                        });
                    }
                });
            });
        } else if (type === "familia") {
            Object.values(this.forums).forEach(forum => {
                forum.varas.forEach(vara => {
                    if (vara.specialties.includes("Direito de Família") || vara.specialties.includes("Família")) {
                        results.push({
                            ...vara,
                            forum: forum.name,
                            address: forum.address,
                            phone: forum.phone
                        });
                    }
                });
            });
        }
        
        return results;
    },

    getTribunalByLocation: function(city) {
        const results = [];
        
        Object.values(this.forums).forEach(forum => {
            if (forum.name.toLowerCase().includes(city.toLowerCase())) {
                results.push(forum);
            }
        });
        
        Object.values(this.workCourts).forEach(court => {
            if (court.name.toLowerCase().includes(city.toLowerCase())) {
                results.push(court);
            }
        });
        
        return results;
    },

    searchTribunal: function(query) {
        const results = [];
        const searchTerm = query.toLowerCase();
        
        // Buscar em todos os tribunais
        const allTribunals = [
            ...Object.values(this.forums),
            ...Object.values(this.workCourts),
            ...Object.values(this.superiorCourts),
            ...Object.values(this.publicDefenders),
            ...Object.values(this.publicProsecutors)
        ];
        
        allTribunals.forEach(tribunal => {
            if (tribunal.name.toLowerCase().includes(searchTerm) ||
                tribunal.address.toLowerCase().includes(searchTerm) ||
                (tribunal.judge && tribunal.judge.toLowerCase().includes(searchTerm))) {
                results.push(tribunal);
            }
        });
        
        return results;
    }
};

// Feriados de São Paulo e Mogi das Cruzes
const holidays = {
    "2024": [
        // Feriados Nacionais
        { date: "01/01", name: "Confraternização Universal", type: "nacional" },
        { date: "12/02", name: "Carnaval", type: "nacional" },
        { date: "13/02", name: "Carnaval", type: "nacional" },
        { date: "29/03", name: "Paixão de Cristo", type: "nacional" },
        { date: "21/04", name: "Tiradentes", type: "nacional" },
        { date: "01/05", name: "Dia do Trabalhador", type: "nacional" },
        { date: "09/09", name: "Independência do Brasil", type: "nacional" },
        { date: "12/10", name: "Nossa Senhora Aparecida", type: "nacional" },
        { date: "02/11", name: "Finados", type: "nacional" },
        { date: "15/11", name: "Proclamação da República", type: "nacional" },
        { date: "25/12", name: "Natal", type: "nacional" },
        
        // Feriados de São Paulo
        { date: "25/01", name: "Aniversário de São Paulo", type: "municipal" },
        { date: "09/07", name: "Revolução Constitucionalista", type: "estadual" },
        
        // Feriados de Mogi das Cruzes
        { date: "01/09", name: "Aniversário de Mogi das Cruzes", type: "municipal" }
    ],
    
    "2025": [
        // Feriados Nacionais
        { date: "01/01", name: "Confraternização Universal", type: "nacional" },
        { date: "03/03", name: "Carnaval", type: "nacional" },
        { date: "04/03", name: "Carnaval", type: "nacional" },
        { date: "18/04", name: "Paixão de Cristo", type: "nacional" },
        { date: "21/04", name: "Tiradentes", type: "nacional" },
        { date: "01/05", name: "Dia do Trabalhador", type: "nacional" },
        { date: "09/09", name: "Independência do Brasil", type: "nacional" },
        { date: "12/10", name: "Nossa Senhora Aparecida", type: "nacional" },
        { date: "02/11", name: "Finados", type: "nacional" },
        { date: "15/11", name: "Proclamação da República", type: "nacional" },
        { date: "25/12", name: "Natal", type: "nacional" },
        
        // Feriados de São Paulo
        { date: "25/01", name: "Aniversário de São Paulo", type: "municipal" },
        { date: "09/07", name: "Revolução Constitucionalista", type: "estadual" },
        
        // Feriados de Mogi das Cruzes
        { date: "01/09", name: "Aniversário de Mogi das Cruzes", type: "municipal" }
    ]
};

// Exportar para uso global
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { tribunalsDatabase, holidays };
}
