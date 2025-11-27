// Banco de Dados Completo dos Fóruns de São Paulo
const forunsSPDatabase = {
    // Fóruns da Capital - São Paulo
    capital: [
        {
            id: "forum-central_sp",
            name: "Fórum Central de São Paulo",
            address: "Praça da Sé, 385 - Centro, São Paulo - SP",
            zipCode: "01001-000",
            phone: "(11) 2171-4000",
            email: "forumcentral@tjsp.jus.br",
            hours: "08:00 às 18:00",
            specialties: ["Cível", "Criminal", "Família", "Fazenda Pública"],
            type: "Fórum Central"
        },
        {
            id: "forum_santana",
            name: "Fórum Regional de Santana",
            address: "Av. Voluntários da Pátria, 4567 - Santana, São Paulo - SP",
            zipCode: "02011-000",
            phone: "(11) 2221-2000",
            email: "forumsantana@tjsp.jus.br",
            hours: "08:00 às 18:00",
            specialties: ["Cível", "Criminal", "Família"],
            type: "Fórum Regional"
        },
        {
            id: "forum_penha",
            name: "Fórum Regional da Penha",
            address: "Rua Candido Mendes, 157 - Penha, São Paulo - SP",
            zipCode: "03631-000",
            phone: "(11) 2171-4000",
            email: "forumpenha@tjsp.jus.br",
            hours: "08:00 às 18:00",
            specialties: ["Cível", "Criminal", "Família"],
            type: "Fórum Regional"
        },
        {
            id: "forum_itaquera",
            name: "Fórum Regional de Itaquera",
            address: "Av. José Pinheiro Borges, 60 - Itaquera, São Paulo - SP",
            zipCode: "08275-000",
            phone: "(11) 2171-4000",
            email: "forumitaquera@tjsp.jus.br",
            hours: "08:00 às 18:00",
            specialties: ["Cível", "Criminal", "Família"],
            type: "Fórum Regional"
        },
        {
            id: "forum_ibirapuera",
            name: "Fórum Regional do Ibirapuera",
            address: "Av. República do Líbano, 531 - Ibirapuera, São Paulo - SP",
            zipCode: "04502-000",
            phone: "(11) 2171-4000",
            email: "forumibirapuera@tjsp.jus.br",
            hours: "08:00 às 18:00",
            specialties: ["Cível", "Criminal", "Família"],
            type: "Fórum Regional"
        },
        {
            id: "forum_santo_amaro",
            name: "Fórum Regional de Santo Amaro",
            address: "Rua Padre José Maria, 555 - Santo Amaro, São Paulo - SP",
            zipCode: "04753-060",
            phone: "(11) 2171-4000",
            email: "forumsantoamaro@tjsp.jus.br",
            hours: "08:00 às 18:00",
            specialties: ["Cível", "Criminal", "Família"],
            type: "Fórum Regional"
        },
        {
            id: "forum_lapa",
            name: "Fórum Regional da Lapa",
            address: "Rua Guaicurus, 1000 - Lapa, São Paulo - SP",
            zipCode: "05033-001",
            phone: "(11) 2171-4000",
            email: "forumlapa@tjsp.jus.br",
            hours: "08:00 às 18:00",
            specialties: ["Cível", "Criminal", "Família"],
            type: "Fórum Regional"
        },
        {
            id: "forum_tatuape",
            name: "Fórum Regional do Tatuapé",
            address: "Rua Serra de Bragança, 1120 - Tatuapé, São Paulo - SP",
            zipCode: "03318-000",
            phone: "(11) 2171-4000",
            email: "forumtatuape@tjsp.jus.br",
            hours: "08:00 às 18:00",
            specialties: ["Cível", "Criminal", "Família"],
            type: "Fórum Regional"
        }
    ],

    // Fóruns da Grande São Paulo
    grandeSP: [
        {
            id: "forum_mogi_das_cruzes",
            name: "Fórum de Mogi das Cruzes",
            address: "Rua Dr. Paulo de Souza Queiroz, 200 - Centro, Mogi das Cruzes - SP",
            zipCode: "08710-090",
            phone: "(11) 4798-7000",
            email: "forummogi@tjsp.jus.br",
            hours: "08:00 às 17:00",
            specialties: ["Cível", "Criminal", "Família", "Fazenda Pública"],
            type: "Fórum Municipal"
        },
        {
            id: "forum_suzano",
            name: "Fórum de Suzano",
            address: "Rua General Francisco Glicério, 1290 - Centro, Suzano - SP",
            zipCode: "08674-000",
            phone: "(11) 4742-5000",
            email: "forumsuzano@tjsp.jus.br",
            hours: "08:00 às 17:00",
            specialties: ["Cível", "Criminal", "Família"],
            type: "Fórum Municipal"
        },
        {
            id: "forum_guarulhos",
            name: "Fórum de Guarulhos",
            address: "Av. Tiradentes, 5000 - Centro, Guarulhos - SP",
            zipCode: "07095-900",
            phone: "(11) 2089-2000",
            email: "forumguarulhos@tjsp.jus.br",
            hours: "08:00 às 17:00",
            specialties: ["Cível", "Criminal", "Família"],
            type: "Fórum Municipal"
        },
        {
            id: "forum_sao_bernardo",
            name: "Fórum de São Bernardo do Campo",
            address: "Rua Marechal Deodoro, 2175 - Centro, São Bernardo do Campo - SP",
            zipCode: "09750-000",
            phone: "(11) 4123-9000",
            email: "forumsbc@tjsp.jus.br",
            hours: "08:00 às 17:00",
            specialties: ["Cível", "Criminal", "Família"],
            type: "Fórum Municipal"
        },
        {
            id: "forum_santo_andre",
            name: "Fórum de Santo André",
            address: "Praça IV Centenário, 1 - Centro, Santo André - SP",
            zipCode: "09015-060",
            phone: "(11) 4433-4000",
            email: "forumsantoandre@tjsp.jus.br",
            hours: "08:00 às 17:00",
            specialties: ["Cível", "Criminal", "Família"],
            type: "Fórum Municipal"
        },
        {
            id: "forum_osasco",
            name: "Fórum de Osasco",
            address: "Rua Antonio Agu, 400 - Centro, Osasco - SP",
            zipCode: "06013-110",
            phone: "(11) 3684-9000",
            email: "forumosasco@tjsp.jus.br",
            hours: "08:00 às 17:00",
            specialties: ["Cível", "Criminal", "Família"],
            type: "Fórum Municipal"
        },
        {
            id: "forum_barueri",
            name: "Fórum de Barueri",
            address: "Av. Henriqueta Mendes Guerra, 800 - Centro, Barueri - SP",
            zipCode: "06401-135",
            phone: "(11) 4199-9000",
            email: "forumbarueri@tjsp.jus.br",
            hours: "08:00 às 17:00",
            specialties: ["Cível", "Criminal", "Família"],
            type: "Fórum Municipal"
        },
        {
            id: "forum_jundiai",
            name: "Fórum de Jundiaí",
            address: "Rua Barão de Jundiaí, 109 - Centro, Jundiaí - SP",
            zipCode: "13201-010",
            phone: "(11) 4580-9000",
            email: "forumjundiai@tjsp.jus.br",
            hours: "08:00 às 17:00",
            specialties: ["Cível", "Criminal", "Família"],
            type: "Fórum Municipal"
        },
        {
            id: "forum_campinas",
            name: "Fórum de Campinas",
            address: "Av. Anchieta, 200 - Centro, Campinas - SP",
            zipCode: "13015-000",
            phone: "(19) 3733-9000",
            email: "forumcampinas@tjsp.jus.br",
            hours: "08:00 às 17:00",
            specialties: ["Cível", "Criminal", "Família"],
            type: "Fórum Municipal"
        },
        {
            id: "forum_santos",
            name: "Fórum de Santos",
            address: "Praça dos Andradas, 20 - Centro, Santos - SP",
            zipCode: "11013-000",
            phone: "(13) 3219-9000",
            email: "forumsantos@tjsp.jus.br",
            hours: "08:00 às 17:00",
            specialties: ["Cível", "Criminal", "Família"],
            type: "Fórum Municipal"
        }
    ],

    // Tribunais Superiores
    tribunaisSuperiores: [
        {
            id: "tjsp",
            name: "Tribunal de Justiça de São Paulo",
            address: "Palácio da Justiça - Praça da Sé, 385 - Centro, São Paulo - SP",
            zipCode: "01001-ído",
            phone: "(11) 2171-4000",
            email: "presidencia@tjsp.jus.br",
            hours: "08:00 às 18:00",
            specialties: ["Recursos", "Habeas Corpus", "Mandado de Segurança"],
            type: "Tribunal de Justiça"
        },
        {
            id: "trt2",
            name: "Tribunal Regional do Trabalho da 2ª Região",
            address: "Rua da Consolação, 1245 - Consolação, São Paulo - SP",
            zipCode: "01302-001",
            phone: "(11) 3016-5000",
            email: "presidencia@trt2.jus.br",
            hours: "08:00 às 18:00",
            specialties: ["Trabalhista", "Recursos Trabalhistas"],
            type: "Tribunal Regional do Trabalho"
        },
        {
            id: "trf3",
            name: "Tribunal Regional Federal da 3ª Região",
            address: "Av. Paulista, 1842 - Bela Vista, São Paulo - SP",
            zipCode: "01310-200",
            phone: "(11) 3017-4000",
            email: "presidencia@trf3.jus.br",
            hours: "08:00 às 18:00",
            specialties: ["Federal", "Recursos Federais"],
            type: "Tribunal Regional Federal"
        },
        {
            id: "tst",
            name: "Tribunal Superior do Trabalho",
            address: "SQS 504/505 - Brasília - DF",
            zipCode: "70390-050",
            phone: "(61) 3043-4000",
            email: "presidencia@tst.jus.br",
            hours: "08:00 às 18:00",
            specialties: ["Recursos Trabalhistas Superiores"],
            type: "Tribunal Superior"
        }
    ],

    // Funções de busca e filtro
    functions: {
        // Buscar fórum por ID
        getForumById: function(id) {
            const allForums = [
                ...this.capital,
                ...this.grandeSP,
                ...this.tribunaisSuperiores
            ];
            return allForums.find(forum => forum.id === id);
        },

        // Buscar fóruns por cidade
        getForumsByCity: function(city) {
            const allForums = [
                ...this.capital,
                ...this.grandeSP,
                ...this.tribunaisSuperiores
            ];
            return allForums.filter(forum => 
                forum.name.toLowerCase().includes(city.toLowerCase()) ||
                forum.address.toLowerCase().includes(city.toLowerCase())
            );
        },

        // Buscar fóruns por tipo
        getForumsByType: function(type) {
            const allForums = [
                ...this.capital,
                ...this.grandeSP,
                ...this.tribunaisSuperiores
            ];
            return allForums.filter(forum => forum.type === type);
        },

        // Buscar fóruns por especialidade
        getForumsBySpecialty: function(specialty) {
            const allForums = [
                ...this.capital,
                ...this.grandeSP,
                ...this.tribunaisSuperiores
            ];
            return allForums.filter(forum => 
                forum.specialties.some(spec => 
                    spec.toLowerCase().includes(specialty.toLowerCase())
                )
            );
        },

        // Obter todos os fóruns
        getAllForums: function() {
            return [
                ...this.capital,
                ...this.grandeSP,
                ...this.tribunaisSuperiores
            ];
        },

        // Buscar fóruns próximos (simulação por CEP)
        getNearbyForums: function(zipCode) {
            // Lógica simplificada - em produção seria mais complexa
            const cep = zipCode.replace(/\D/g, '');
            const prefix = cep.substring(0, 3);
            
            if (prefix === '010' || prefix === '020' || prefix === '030') {
                return this.capital;
            } else if (prefix === '087' || prefix === '086') {
                return this.grandeSP.filter(f => f.id.includes('mogi') || f.id.includes('suzano'));
            } else {
                return this.grandeSP;
            }
        }
    }
};

// Exportar para uso global
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { forunsSPDatabase };
}

