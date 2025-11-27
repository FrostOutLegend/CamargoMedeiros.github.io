// Banco de dados de Usuários do Sistema
const usersDatabase = {
    // Administradores
    admins: {
        "breno-admin": {
            id: "breno-admin",
            name: "Breno",
            lastName: "Medeiros Camargo",
            email: "breno@medeiroscamargo.com.br",
            phone: "(11) 99999-9999",
            cpf: "111.111.111-11",
            role: "admin",
            position: "Administrador do Sistema",
            address: {
                street: "Rua das Flores, 123",
                neighborhood: "Centro",
                city: "São Paulo",
                state: "SP",
                zipCode: "01234-567"
            },
            personalInfo: {
                birthDate: "1985-03-15",
                maritalStatus: "Casado",
                emergencyContact: {
                    name: "Maria Medeiros",
                    phone: "(11) 88888-8888",
                    relationship: "Esposa"
                }
            },
            workInfo: {
                hireDate: "2020-01-15",
                department: "Administração",
                salary: "R$ 15.000,00",
                benefits: ["Vale Refeição", "Plano de Saúde", "Vale Transporte"]
            },
            permissions: ["all"],
            status: "active",
            lastLogin: "2024-02-15T10:30:00",
            createdAt: "2020-01-15T09:00:00"
        }
    },

    // Advogadas (Gerentes)
    lawyers: {
        "gabriela-lawyer": {
            id: "gabriela-lawyer",
            name: "Gabriela",
            lastName: "Schiavi",
            email: "gabriela@medeiroscamargo.com.br",
            phone: "(11) 98765-4321",
            cpf: "222.222.222-22",
            role: "gerente",
            position: "Advogada Sócia",
            oab: "SP 123.456",
            specialties: ["Direito Trabalhista", "Direito Civil", "Direito de Família"],
            address: {
                street: "Av. Paulista, 1000",
                neighborhood: "Bela Vista",
                city: "São Paulo",
                state: "SP",
                zipCode: "01310-100"
            },
            personalInfo: {
                birthDate: "1988-07-22",
                maritalStatus: "Solteira",
                emergencyContact: {
                    name: "Carlos Schiavi",
                    phone: "(11) 87654-3210",
                    relationship: "Pai"
                }
            },
            workInfo: {
                hireDate: "2018-06-01",
                department: "Advocacia",
                salary: "R$ 12.000,00",
                benefits: ["Vale Refeição", "Plano de Saúde", "Vale Transporte", "Participação nos Lucros"]
            },
            permissions: ["all_clients", "all_processes", "calendar", "reports"],
            status: "active",
            lastLogin: "2024-02-15T14:20:00",
            createdAt: "2018-06-01T08:00:00",
            casesHandled: 45,
            successRate: 92
        },

        "juliana-lawyer": {
            id: "juliana-lawyer",
            name: "Juliana",
            lastName: "Santos Rodrigues",
            email: "juliana@medeiroscamargo.com.br",
            phone: "(11) 97654-3210",
            cpf: "333.333.333-33",
            role: "gerente",
            position: "Advogada Sócia",
            oab: "SP 789.012",
            specialties: ["Direito Penal", "Direito do Consumidor", "Direito Civil"],
            address: {
                street: "Rua da Consolação, 2000",
                neighborhood: "Consolação",
                city: "São Paulo",
                state: "SP",
                zipCode: "01302-001"
            },
            personalInfo: {
                birthDate: "1990-11-10",
                maritalStatus: "Casada",
                emergencyContact: {
                    name: "Roberto Rodrigues",
                    phone: "(11) 76543-2109",
                    relationship: "Marido"
                }
            },
            workInfo: {
                hireDate: "2019-03-15",
                department: "Advocacia",
                salary: "R$ 11.500,00",
                benefits: ["Vale Refeição", "Plano de Saúde", "Vale Transporte", "Participação nos Lucros"]
            },
            permissions: ["all_clients", "all_processes", "calendar", "reports"],
            status: "active",
            lastLogin: "2024-02-15T16:45:00",
            createdAt: "2019-03-15T09:00:00",
            casesHandled: 38,
            successRate: 88
        }
    },

    // Clientes
    clients: {
        "joao-silva": {
            id: "joao-silva",
            name: "João",
            lastName: "Silva",
            email: "joao.silva@email.com",
            phone: "(11) 91234-5678",
            cpf: "444.444.444-44",
            role: "cliente",
            position: "Cliente",
            address: {
                street: "Rua das Palmeiras, 456",
                neighborhood: "Vila Madalena",
                city: "São Paulo",
                state: "SP",
                zipCode: "05433-001"
            },
            personalInfo: {
                birthDate: "1975-05-18",
                maritalStatus: "Casado",
                profession: "Engenheiro",
                emergencyContact: {
                    name: "Ana Silva",
                    phone: "(11) 92345-6789",
                    relationship: "Esposa"
                }
            },
            workInfo: {
                company: "Construtora ABC Ltda",
                position: "Engenheiro Sênior",
                salary: "R$ 8.500,00",
                workAddress: "Av. Faria Lima, 2000 - Itaim Bibi, São Paulo - SP"
            },
            assignedLawyer: "gabriela-lawyer",
            status: "active",
            lastLogin: "2024-02-14T09:15:00",
            createdAt: "2023-08-20T10:30:00",
            totalProcesses: 2,
            activeProcesses: 1
        },

        "maria-santos": {
            id: "maria-santos",
            name: "Maria",
            lastName: "Santos",
            email: "maria.santos@email.com",
            phone: "(11) 93456-7890",
            cpf: "555.555.555-55",
            role: "cliente",
            position: "Cliente",
            address: {
                street: "Rua das Rosas, 789",
                neighborhood: "Centro",
                city: "Mogi das Cruzes",
                state: "SP",
                zipCode: "08780-900"
            },
            personalInfo: {
                birthDate: "1982-12-03",
                maritalStatus: "Divorciada",
                profession: "Professora",
                emergencyContact: {
                    name: "Carlos Santos",
                    phone: "(11) 94567-8901",
                    relationship: "Irmão"
                }
            },
            workInfo: {
                company: "Escola Municipal de Mogi das Cruzes",
                position: "Professora de Matemática",
                salary: "R$ 4.200,00",
                workAddress: "Rua Dr. Deodato Wertheimer, 500 - Centro, Mogi das Cruzes - SP"
            },
            assignedLawyer: "juliana-lawyer",
            status: "active",
            lastLogin: "2024-02-13T14:30:00",
            createdAt: "2023-10-15T11:00:00",
            totalProcesses: 1,
            activeProcesses: 1
        },

        "pedro-costa": {
            id: "pedro-costa",
            name: "Pedro",
            lastName: "Costa",
            email: "pedro.costa@email.com",
            phone: "(11) 95678-9012",
            cpf: "666.666.666-66",
            role: "cliente",
            position: "Cliente",
            address: {
                street: "Av. Brasil, 1234",
                neighborhood: "Jardim das Américas",
                city: "Guarulhos",
                state: "SP",
                zipCode: "07010-100"
            },
            personalInfo: {
                birthDate: "1978-09-25",
                maritalStatus: "Casado",
                profession: "Vendedor",
                emergencyContact: {
                    name: "Lucia Costa",
                    phone: "(11) 96789-0123",
                    relationship: "Esposa"
                }
            },
            workInfo: {
                company: "Loja de Eletrônicos XYZ",
                position: "Vendedor",
                salary: "R$ 2.800,00",
                workAddress: "Rua João Gonçalves, 800 - Centro, Guarulhos - SP"
            },
            assignedLawyer: "gabriela-lawyer",
            status: "active",
            lastLogin: "2024-02-12T16:20:00",
            createdAt: "2023-12-01T09:15:00",
            totalProcesses: 1,
            activeProcesses: 1
        },

        "ana-oliveira": {
            id: "ana-oliveira",
            name: "Ana",
            lastName: "Oliveira",
            email: "ana.oliveira@email.com",
            phone: "(11) 97890-1234",
            cpf: "777.777.777-77",
            role: "cliente",
            position: "Cliente",
            address: {
                street: "Rua das Margaridas, 567",
                neighborhood: "Vila Nova",
                city: "São Paulo",
                state: "SP",
                zipCode: "02345-678"
            },
            personalInfo: {
                birthDate: "1985-04-12",
                maritalStatus: "Solteira",
                profession: "Designer",
                emergencyContact: {
                    name: "Paulo Oliveira",
                    phone: "(11) 98901-2345",
                    relationship: "Pai"
                }
            },
            workInfo: {
                company: "Agência de Publicidade Creative",
                position: "Designer Gráfico",
                salary: "R$ 5.500,00",
                workAddress: "Av. Paulista, 1500 - Bela Vista, São Paulo - SP"
            },
            assignedLawyer: "juliana-lawyer",
            status: "active",
            lastLogin: "2024-02-11T11:45:00",
            createdAt: "2024-01-10T14:20:00",
            totalProcesses: 1,
            activeProcesses: 1
        },

        "carlos-silva": {
            id: "carlos-silva",
            name: "Carlos",
            lastName: "Silva",
            email: "carlos.silva@email.com",
            phone: "(11) 99012-3456",
            cpf: "888.888.888-88",
            role: "cliente",
            position: "Cliente",
            address: {
                street: "Rua dos Cravos, 890",
                neighborhood: "Jardim São Paulo",
                city: "Mogi das Cruzes",
                state: "SP",
                zipCode: "08780-200"
            },
            personalInfo: {
                birthDate: "1970-08-30",
                maritalStatus: "Casado",
                profession: "Médico",
                emergencyContact: {
                    name: "Rosa Silva",
                    phone: "(11) 90123-4567",
                    relationship: "Esposa"
                }
            },
            workInfo: {
                company: "Hospital Municipal de Mogi das Cruzes",
                position: "Médico Cardiologista",
                salary: "R$ 12.000,00",
                workAddress: "Rua Dr. Deodato Wertheimer, 1200 - Centro, Mogi das Cruzes - SP"
            },
            assignedLawyer: "gabriela-lawyer",
            status: "active",
            lastLogin: "2024-02-10T08:30:00",
            createdAt: "2023-11-05T16:45:00",
            totalProcesses: 2,
            activeProcesses: 2
        }
    },

    // Funções auxiliares
    getAllUsers: function() {
        return {
            ...this.admins,
            ...this.lawyers,
            ...this.clients
        };
    },

    getUsersByRole: function(role) {
        const allUsers = this.getAllUsers();
        return Object.values(allUsers).filter(user => user.role === role);
    },

    getUserById: function(id) {
        const allUsers = this.getAllUsers();
        return allUsers[id] || null;
    },

    getClientsByLawyer: function(lawyerId) {
        return Object.values(this.clients).filter(client => client.assignedLawyer === lawyerId);
    },

    searchUsers: function(query) {
        const allUsers = this.getAllUsers();
        const searchTerm = query.toLowerCase();
        
        return Object.values(allUsers).filter(user => 
            user.name.toLowerCase().includes(searchTerm) ||
            user.lastName.toLowerCase().includes(searchTerm) ||
            user.email.toLowerCase().includes(searchTerm) ||
            user.cpf.includes(searchTerm)
        );
    },

    updateUserLastLogin: function(userId) {
        const allUsers = this.getAllUsers();
        if (allUsers[userId]) {
            allUsers[userId].lastLogin = new Date().toISOString();
        }
    },

    getUserStats: function() {
        return {
            totalAdmins: Object.keys(this.admins).length,
            totalLawyers: Object.keys(this.lawyers).length,
            totalClients: Object.keys(this.clients).length,
            activeUsers: Object.values(this.getAllUsers()).filter(user => user.status === 'active').length
        };
    }
};

// Exportar para uso global
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { usersDatabase };
}
