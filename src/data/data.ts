import { IEmployee } from '../../types';

const RAW_DATA = [
    {
        "nome": "Ademir Luiz Xavier Junior",
        "ramal": 4070,
        "email": "ademir.junior@aeb.gov.br",
        "Unidade": "CDT",
        "nome_unidade": "Coordenação de Desenvolvimento de Competências e Tecnologia",
        "cargo": "Tecnologista"
    },
    {
        "nome": "Adriana Elysa Alimandro Corrêa",
        "ramal": 4351,
        "email": "adriana.correa@aeb.gov.br",
        "Unidade": "URRN",
        "nome_unidade": "Unidade Regional de Natal - RN",
        "cargo": "Tecnologista"
    },
    {
        "nome": "Alana Marques Alves Duarte",
        "ramal": 4111,
        "email": "alana.duarte@aeb.gov.br",
        "Unidade": "DGEP",
        "nome_unidade": "Diretoria de Gestão de Portfólio",
        "cargo": "Estagiário"
    },
    {
        "nome": "Alan Carlos Bezerra Vieira",
        "ramal": 4102,
        "email": "alan.vieira@aeb.gov.br",
        "Unidade": "CCS",
        "nome_unidade": "Coordenação de Comunicação Social",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Alan Jayme Veloso Freitas",
        "ramal": 4144,
        "email": "alan.freitas@aeb.gov.br",
        "Unidade": "ACI",
        "nome_unidade": "Assessoria de Cooperação Internacional",
        "cargo": "Assessor Tecnico"
    },
    {
        "nome": "Alessandra Santos Araújo",
        "ramal": 4042,
        "email": "alessandra.araujo@aeb.gov.br",
        "Unidade": "DPOA",
        "nome_unidade": "Diretoria de Planejamento, Orçamento e Administração",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Alessandro Ribeiro Alves",
        "ramal": 4013,
        "email": "alessandro.alves@aeb.gov.br",
        "Unidade": "PROT",
        "nome_unidade": "Seção de Protocolo",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Alexandra Borges da Silva",
        "ramal": 4222,
        "email": "alexandra.silva@aeb.gov.br",
        "Unidade": "ACI",
        "nome_unidade": "Assessoria de Cooperação Internacional",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Alexandre Macedo de Oliveira",
        "ramal": 4311,
        "email": "alexandre.oliveira@aeb.gov.br",
        "Unidade": "URSJC",
        "nome_unidade": "Unidade Regional de São José dos Campos - SP",
        "cargo": "Tecnologista"
    },
    {
        "nome": "Alex Pereira da Cunha Borges",
        "ramal": 4079,
        "email": "alex.borges@aeb.gov.br",
        "Unidade": "CLC",
        "nome_unidade": "Coordenação de Licenciamento, Normas e Comercialização",
        "cargo": "Assistente em Ciência e Tecnologia"
    },
    {
        "nome": "Aline Bessa Veloso",
        "ramal": 4072,
        "email": "aline.veloso@aeb.gov.br",
        "Unidade": "CDT",
        "nome_unidade": "Coordenação de Desenvolvimento de Competências e Tecnologia",
        "cargo": "Tecnologista"
    },
    {
        "nome": "Ana Carolina Carvalho Ferreira da Costa",
        "ramal": 4017,
        "email": "ana.carolina@aeb.gov.br",
        "Unidade": "CTI",
        "nome_unidade": "Coordenação de Tecnologia da Informação",
        "cargo": "Estagiário"
    },
    {
        "nome": "Ana Carolina Nunes Pereira",
        "ramal": 4070,
        "email": "ana.nunes@aeb.gov.br",
        "Unidade": "CLC",
        "nome_unidade": "Coordenação de Licenciamento, Normas e Comercialização",
        "cargo": "Estagiário"
    },
    {
        "nome": "Ana Paula Moreira Alves",
        "ramal": 4172,
        "email": "ana.moreira@aeb.gov.br",
        "Unidade": "DEDH",
        "nome_unidade": "Divisão Estratégica de Desenvolvimento Humano",
        "cargo": "Chefe de Divisão"
    },
    {
        "nome": "Anderson Malta da Silva",
        "ramal": 4068,
        "email": "anderson.malta@aeb.gov.br",
        "Unidade": "DIPA",
        "nome_unidade": "Divisão de Planejamento de Aquisições",
        "cargo": "Chefe de Divisão"
    },
    {
        "nome": "André Inácio do Carmo",
        "ramal": 4173,
        "email": "andre.carmo@aeb.gov.br",
        "Unidade": "DGSE",
        "nome_unidade": "Diretoria de Governança do Setor Espacial",
        "cargo": "Analista em Ciência e Tecnologia"
    },
    {
        "nome": "Andreza Silva Souza",
        "ramal": 4000,
        "email": "andreza.souza@aeb.gov.br",
        "Unidade": "DSG",
        "nome_unidade": "Divisão de Serviços Gerais",
        "cargo": "Recepcionista"
    },
    {
        "nome": "Anna Maria de Oliveira Marques",
        "ramal": 4226,
        "email": "anna.marques@aeb.gov.br",
        "Unidade": "DSEG",
        "nome_unidade": "Divisão de Infraestrutura e Segurança",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Antonio Cristovão dos Santos",
        "ramal": 4029,
        "email": "antonio.santos@aeb.gov.br",
        "Unidade": "COF",
        "nome_unidade": "Coordenação de Orçamento e Finanças",
        "cargo": "Assistente em Ciência e Tecnologia"
    },
    {
        "nome": "Aslei Andrade da Silva",
        "ramal": 4059,
        "email": "aslei.silva@aeb.gov.br",
        "Unidade": "CDT",
        "nome_unidade": "Coordenação de Desenvolvimento de Competências e Tecnologia",
        "cargo": "Analista em Ciência e Tecnologia"
    },
    {
        "nome": "Bernardo dos Santos Veras",
        "ramal": 4051,
        "email": "bernardo.veras@aeb.gov.br",
        "Unidade": "CPP",
        "nome_unidade": "Coordenação de Politicas e Programas",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Bianca Simas Wolfgram",
        "ramal": 4120,
        "email": "bianca.wolfgram@aeb.gov.br",
        "Unidade": "DIAP",
        "nome_unidade": "Divisão de Almoxarifado e Patrimônio",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Brenda Beatriz Maciel da Silva",
        "ramal": 4208,
        "email": "brenda.silva@aeb.gov.br",
        "Unidade": "CMA",
        "nome_unidade": "Coordenação de Monitoramento e Avaliação",
        "cargo": "Estagiário"
    },
    {
        "nome": "Brenda Lopes dos Santos",
        "ramal": 4058,
        "email": "brenda.santos@aeb.gov.br",
        "Unidade": "DCAD",
        "nome_unidade": "Divisão de Cadastro",
        "cargo": "Chefe de Divisão"
    },
    {
        "nome": "Brenda Ribeiro Barbosa",
        "ramal": 4312,
        "email": "brenda.barbosa@aeb.gov.br",
        "Unidade": "URSJC",
        "nome_unidade": "Unidade Regional de São José dos Campos - SP",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Bruna Rodrigues Barbosa",
        "ramal": 4057,
        "email": "bruna.barbosa@aeb.gov.br",
        "Unidade": "DCONT",
        "nome_unidade": "Divisão de Contratações",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Camila Silva Brauna",
        "ramal": 4107,
        "email": "camila.brauna@aeb.gov.br",
        "Unidade": "COAD",
        "nome_unidade": "Coordenação de Administração",
        "cargo": "Analista em Ciência e Tecnologia"
    },
    {
        "nome": "Carla Elisandra Campelo da Silva",
        "ramal": 4073,
        "email": "carla.silva@aeb.gov.br",
        "Unidade": "DPOA",
        "nome_unidade": "Diretoria de Planejamento, Orçamento e Administração",
        "cargo": "Assessor Tecnico"
    },
    {
        "nome": "Carlos Alberto Barbosa",
        "ramal": 4082,
        "email": "carlos.barbosa@aeb.gov.br",
        "Unidade": "DSG",
        "nome_unidade": "Divisão de Serviços Gerais",
        "cargo": "Auxiliar de Serviços Gerais"
    },
    {
        "nome": "Carlos Eduardo Quintanilha Vaz de Oliveira",
        "ramal": 4007,
        "email": "eduardo.quintanilha@aeb.gov.br",
        "Unidade": "CSS",
        "nome_unidade": "Coordenação de Segmento Solo",
        "cargo": "Tecnologista"
    },
    {
        "nome": "Carlos Magno Ferreira Chaves",
        "ramal": 4332,
        "email": "carlos.chaves@aeb.gov.br",
        "Unidade": "URMA",
        "nome_unidade": "Unidade Regional de Alcântara - MA",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Carolina Pereira Pedroso",
        "ramal": 4165,
        "email": "carolina.pedroso@aeb.gov.br",
        "Unidade": "DIEN",
        "nome_unidade": "Diretoria de Inteligência Estratégica e Novos Negócios",
        "cargo": "Analista em Ciência e Tecnologia"
    },
    {
        "nome": "Chesllen da Silva Pereira",
        "ramal": 4002,
        "email": "chesllen.pereira@aeb.gov.br",
        "Unidade": "DSEG",
        "nome_unidade": "Divisão de Infraestrutura e Segurança",
        "cargo": "Chefe de Divisão"
    },
    {
        "nome": "Claudio Roberto Vieira",
        "ramal": 4092,
        "email": "claudio@aeb.gov.br",
        "Unidade": "DIEN",
        "nome_unidade": "Diretoria de Inteligência Estratégica e Novos Negócios",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Clayton Martins Silva",
        "ramal": 4112,
        "email": "clayton.silva@aeb.gov.br",
        "Unidade": "DPAG",
        "nome_unidade": "Divisão de Pagamento",
        "cargo": "Assistente em Ciência e Tecnologia"
    },
    {
        "nome": "Clemilton Pereira da Silva",
        "ramal": 4124,
        "email": "clemilton.silva@aeb.gov.br",
        "Unidade": "DIAP",
        "nome_unidade": "Divisão de Almoxarifado e Patrimônio",
        "cargo": "Chefe de Divisão"
    },
    {
        "nome": "Cristiano Queiroz Vilanova",
        "ramal": 4097,
        "email": "cristiano.vilanova@aeb.gov.br",
        "Unidade": "CLC",
        "nome_unidade": "Coordenação de Licenciamento, Normas e Comercialização",
        "cargo": "Coordenador"
    },
    {
        "nome": "Crystiane Andrade Sousa Tiemann",
        "ramal": 4315,
        "email": "crystiane.tiemann@aeb.gov.br",
        "Unidade": "DGSE",
        "nome_unidade": "Diretoria de Governança do Setor Espacial",
        "cargo": "Tecnologista"
    },
    {
        "nome": "Danielle Ferreira de Andrade",
        "ramal": 4331,
        "email": "danielle.andrade@aeb.gov.br",
        "Unidade": "URMA",
        "nome_unidade": "Unidade Regional de Alcântara - MA",
        "cargo": "Coordenador"
    },
    {
        "nome": "Daniel Oscar Gurgel De Miranda",
        "ramal": 4062,
        "email": "daniel.miranda@aeb.gov.br",
        "Unidade": "CEG",
        "nome_unidade": "Coordenação de Estruturação e Governança",
        "cargo": "Estagiário"
    },
    {
        "nome": "Danilo Queirós de Freitas",
        "ramal": 4323,
        "email": "danilo.freitas@aeb.gov.br",
        "Unidade": "DGEP",
        "nome_unidade": "Diretoria de Gestão de Portfólio",
        "cargo": "Tecnologista"
    },
    {
        "nome": "Danilo Sakay",
        "ramal": 4049,
        "email": "danilo.sakay@aeb.gov.br",
        "Unidade": "DIEN",
        "nome_unidade": "Diretoria de Inteligência Estratégica e Novos Negócios",
        "cargo": "Assessor Tecnico"
    },
    {
        "nome": "Danusa Pegoraro Szimanski",
        "ramal": 4080,
        "email": "danusa.szimanski@aeb.gov.br",
        "Unidade": "CDT",
        "nome_unidade": "Coordenação de Desenvolvimento de Competências e Tecnologia",
        "cargo": "Assistente em Ciência e Tecnologia"
    },
    {
        "nome": "Dedna Raimunda Diniz Cantanhede",
        "ramal": 4333,
        "email": "dedna.cantanhede@aeb.gov.br",
        "Unidade": "URMA",
        "nome_unidade": "Unidade Regional de Alcântara - MA",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Denise da Silva Batista",
        "ramal": 4321,
        "email": "denise.batista@aeb.gov.br",
        "Unidade": "GAB",
        "nome_unidade": "Gabinete",
        "cargo": "Analista em Ciência e Tecnologia"
    },
    {
        "nome": "Duran Silva Vasconcelos",
        "ramal": 4352,
        "email": "duran.vasconcelos@aeb.gov.br",
        "Unidade": "URRN",
        "nome_unidade": "Unidade Regional de Natal - RN",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Ediléia Fátima Gregolin",
        "ramal": 4100,
        "email": "edileia.gregolin@aeb.gov.br",
        "Unidade": "PRE",
        "nome_unidade": "Presidência",
        "cargo": "Secretário Executivo"
    },
    {
        "nome": "Edivaldo Sousa Gonçalves",
        "ramal": 4089,
        "email": "edivaldosousa@aeb.gov.br",
        "Unidade": "DSG",
        "nome_unidade": "Divisão de Serviços Gerais",
        "cargo": "Agente Administrativo"
    },
    {
        "nome": "Edvaldo Dias Da Silva",
        "ramal": 4189,
        "email": "edvaldo.silva@aeb.gov.br",
        "Unidade": "ARI",
        "nome_unidade": "Assessoria de Relações Institucionais e Comunicação",
        "cargo": "Chefe de Assessoria"
    },
    {
        "nome": "Elaine Alves da Silva",
        "ramal": 4076,
        "email": "elaine.silva@aeb.gov.br",
        "Unidade": "DPOA",
        "nome_unidade": "Diretoria de Planejamento, Orçamento e Administração",
        "cargo": "Secretário Executivo"
    },
    {
        "nome": "Erick Danielson De Lima Freitas",
        "ramal": 4129,
        "email": "erick.freitas@aeb.gov.br",
        "Unidade": "DIAP",
        "nome_unidade": "Divisão de Almoxarifado e Patrimônio",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Erik Busnello Imbuzeiro",
        "ramal": 4095,
        "email": "erik.imbuzeiro@aeb.gov.br",
        "Unidade": "CEN",
        "nome_unidade": "Coordenação de Estudo Estratégicos e Novos Negócios",
        "cargo": "Assistente"
    },
    {
        "nome": "Erislane de Carvalho Barroso",
        "ramal": 4221,
        "email": "erislane.barroso@aeb.gov.br",
        "Unidade": "DSG",
        "nome_unidade": "Divisão de Serviços Gerais",
        "cargo": "Auxiliar de Serviços Gerais"
    },
    {
        "nome": "Evelyn Caroline Morais Targino",
        "ramal": 4126,
        "email": "evelyn.targino@aeb.gov.br",
        "Unidade": "CMA",
        "nome_unidade": "Coordenação de Monitoramento e Avaliação",
        "cargo": "Estagiário"
    },
    {
        "nome": "Fábio Almeida Rodrigues",
        "ramal": 4134,
        "email": "fabio.rodrigues@aeb.gov.br",
        "Unidade": "GAB",
        "nome_unidade": "Gabinete",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Fábio França Silva Araújo",
        "ramal": 4884,
        "email": "fabio.araujo@aeb.gov.br",
        "Unidade": "CEG",
        "nome_unidade": "Coordenação de Estruturação e Governança",
        "cargo": "Coordenador"
    },
    {
        "nome": "Fábio Rezende Prado dos Santos",
        "ramal": 4109,
        "email": "fabio.santos@aeb.gov.br",
        "Unidade": "CVL",
        "nome_unidade": "Coordenação de Veículos Lançadores",
        "cargo": "Tecnologista"
    },
    {
        "nome": "Felipe Ferreira Fraga",
        "ramal": 4131,
        "email": "felipe.fraga@aeb.gov.br",
        "Unidade": "CSA",
        "nome_unidade": "Coordenação de Satélites e Aplicações",
        "cargo": "Tecnologista"
    },
    {
        "nome": "Felipe Morais Leite",
        "ramal": 4159,
        "email": "felipe.leite@aeb.gov.br",
        "Unidade": "PROT",
        "nome_unidade": "Seção de Protocolo",
        "cargo": "Estagiário"
    },
    {
        "nome": "Fernanda de Paula Lobo Melo",
        "ramal": 4064,
        "email": "fernanda.lobo@aeb.gov.br",
        "Unidade": "OUV",
        "nome_unidade": "Coordenação de Ouvidoria e Acesso à Informação",
        "cargo": "Coordenador"
    },
    {
        "nome": "Fernanda Lins Leal Uchôa de Lima",
        "ramal": 4175,
        "email": "fernanda.lima@aeb.gov.br",
        "Unidade": "CPP",
        "nome_unidade": "Coordenação de Politicas e Programas",
        "cargo": "Tecnologista"
    },
    {
        "nome": "Fernando Antônio Silva Ferreira",
        "ramal": 4033,
        "email": "fernando.ferreira@aeb.gov.br",
        "Unidade": "DIAP",
        "nome_unidade": "Divisão de Almoxarifado e Patrimônio",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Fernando Silva de Souza",
        "ramal": 4038,
        "email": "fernando.souza@aeb.gov.br",
        "Unidade": "DPOA",
        "nome_unidade": "Diretoria de Planejamento, Orçamento e Administração",
        "cargo": "Assistente"
    },
    {
        "nome": "Francisca Galvão Marques",
        "ramal": 4158,
        "email": "francisca.marques@aeb.gov.br",
        "Unidade": "PF",
        "nome_unidade": "Procuradoria Federal",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Francisca Isilda de Brito Feitosa Souza",
        "ramal": 4023,
        "email": "francisca.souza@aeb.gov.br",
        "Unidade": "COF",
        "nome_unidade": "Coordenação de Orçamento e Finanças",
        "cargo": "Chefe de Serviço"
    },
    {
        "nome": "Francisco de Assis Bento Filho",
        "ramal": 4118,
        "email": "francisco.filho@aeb.gov.br",
        "Unidade": "DSG",
        "nome_unidade": "Divisão de Serviços Gerais",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Francisco de Carvalho Dias",
        "ramal": 4063,
        "email": "carvalho@aeb.gov.br",
        "Unidade": "DIAP",
        "nome_unidade": "Divisão de Almoxarifado e Patrimônio",
        "cargo": "Auxiliar de Serviços Gerais"
    },
    {
        "nome": "Gabriela Delgado de Oliveira e Silva",
        "ramal": 4044,
        "email": "gabriela.delgado@aeb.gov.br",
        "Unidade": "AUDIN",
        "nome_unidade": "Auditoria Interna",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Gabriela Nunes Lima",
        "ramal": 4000,
        "email": "gabriela.lima@aeb.gov.br",
        "Unidade": "DSG",
        "nome_unidade": "Divisão de Serviços Gerais",
        "cargo": "Recepcionista"
    },
    {
        "nome": "Gabriela Tibery Rosa",
        "ramal": 4026,
        "email": "gabriela.rosa@aeb.gov.br",
        "Unidade": "PROT",
        "nome_unidade": "Seção de Protocolo",
        "cargo": "Estagiário"
    },
    {
        "nome": "Gabriel Frazão Silva",
        "ramal": 4053,
        "email": "gabriel.frazao@aeb.gov.br",
        "Unidade": "CLC",
        "nome_unidade": "Coordenação de Licenciamento, Normas e Comercialização",
        "cargo": "Tecnologista"
    },
    {
        "nome": "Gabriella Victoria Macedo Nehme",
        "ramal": 4005,
        "email": "gabriella.nehme@aeb.gov.br",
        "Unidade": "DSG",
        "nome_unidade": "Divisão de Serviços Gerais",
        "cargo": "Estagiário"
    },
    {
        "nome": "Gabriel Vinicius Mendes Soares de Sousa",
        "ramal": 4046,
        "email": "gabriel.souza@aeb.gov.br",
        "Unidade": "ARI",
        "nome_unidade": "Assessoria de Relações Institucionais e Comunicação",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Gilmar de Sousa Silva",
        "ramal": 4168,
        "email": "gilmar.silva@aeb.gov.br",
        "Unidade": "COF",
        "nome_unidade": "Coordenação de Orçamento e Finanças",
        "cargo": "Assistente em Ciência e Tecnologia"
    },
    {
        "nome": "Gilmar Rodrigues Mourão",
        "ramal": 4071,
        "email": "gilmar@aeb.gov.br",
        "Unidade": "DIAP",
        "nome_unidade": "Divisão de Almoxarifado e Patrimônio",
        "cargo": "Auxiliar de Serviços Gerais"
    },
    {
        "nome": "Giovanna Sampaio Medeiros Rocha",
        "ramal": 4204,
        "email": "giovanna.rocha@aeb.gov.br",
        "Unidade": "DIAP",
        "nome_unidade": "Divisão de Almoxarifado e Patrimônio",
        "cargo": "Estagiário"
    },
    {
        "nome": "Giovanni Figueira",
        "ramal": 4103,
        "email": "giovanni.figueira@aeb.gov.br",
        "Unidade": "DIEN",
        "nome_unidade": "Diretoria de Inteligência Estratégica e Novos Negócios",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Graciete Oliveira Abreu",
        "ramal": 4091,
        "email": "graciete.oliveira@aeb.gov.br",
        "Unidade": "DSG",
        "nome_unidade": "Divisão de Serviços Gerais",
        "cargo": "Recepcionista"
    },
    {
        "nome": "Guilherme Araújo Sousa",
        "ramal": 4071,
        "email": "guilherme.sousa@aeb.gov.br",
        "Unidade": "DIAP",
        "nome_unidade": "Divisão de Almoxarifado e Patrimônio",
        "cargo": "Auxiliar de Serviços Gerais"
    },
    {
        "nome": "Gustavo Moreira Neris",
        "ramal": 4889,
        "email": "gustavo.neris@aeb.gov.br",
        "Unidade": "DGEP",
        "nome_unidade": "Diretoria de Gestão de Portfólio",
        "cargo": "Estagiário"
    },
    {
        "nome": "Henrique Tróccoli Junior",
        "ramal": 4170,
        "email": "henrique.junior@aeb.gov.br",
        "Unidade": "DAP",
        "nome_unidade": "Divisão de Análises e Pareceres",
        "cargo": "Procurador Federal"
    },
    {
        "nome": "Híris de Paulo Martins",
        "ramal": 4320,
        "email": "hiris.martins@aeb.gov.br",
        "Unidade": "GAB",
        "nome_unidade": "Gabinete",
        "cargo": "Analista em Ciência e Tecnologia"
    },
    {
        "nome": "Ian Grosner",
        "ramal": 4004,
        "email": "ian.grosner@aeb.gov.br",
        "Unidade": "PF",
        "nome_unidade": "Procuradoria Federal",
        "cargo": "Procurador Federal"
    },
    {
        "nome": "Isaac Teles de Souza",
        "ramal": 4334,
        "email": "isaac.souza@aeb.gov.br",
        "Unidade": "URMA",
        "nome_unidade": "Unidade Regional de Alcântara - MA",
        "cargo": "Tecnologista"
    },
    {
        "nome": "Isabella Balbueno Romão",
        "ramal": 5184,
        "email": "isabella.romao@aeb.gov.br",
        "Unidade": "CTI",
        "nome_unidade": "Coordenação de Tecnologia da Informação",
        "cargo": "Estagiário"
    },
    {
        "nome": "Jaime Augusto da Silva",
        "ramal": 4313,
        "email": "jaime.silva@aeb.gov.br",
        "Unidade": "URSJC",
        "nome_unidade": "Unidade Regional de São José dos Campos - SP",
        "cargo": "Tecnologista"
    },
    {
        "nome": "Jarlan Manoel Dos Santos",
        "ramal": 4041,
        "email": "jarlan.santos@aeb.gov.br",
        "Unidade": "DIPA",
        "nome_unidade": "Divisão de Planejamento de Aquisições",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Jhonata Barbosa da Silva",
        "ramal": 4499,
        "email": "jhonata.silva@aeb.gov.br",
        "Unidade": "CEG",
        "nome_unidade": "Coordenação de Estruturação e Governança",
        "cargo": "Tecnologista"
    },
    {
        "nome": "Jhony Everton Vieira da Silva",
        "ramal": 4140,
        "email": "jhony.silva@aeb.gov.br",
        "Unidade": "CCS",
        "nome_unidade": "Coordenação de Comunicação Social",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Joana Darc Mesquita Araujo",
        "ramal": 4067,
        "email": "joanadarc@aeb.gov.br",
        "Unidade": "DGEP",
        "nome_unidade": "Diretoria de Gestão de Portfólio",
        "cargo": "Secretário Executivo"
    },
    {
        "nome": "João Evangelista Pereira Barbosa",
        "ramal": 4071,
        "email": "joao.barbosa@aeb.gov.br",
        "Unidade": "DIAP",
        "nome_unidade": "Divisão de Almoxarifado e Patrimônio",
        "cargo": "Auxiliar de Serviços Gerais"
    },
    {
        "nome": "João Sergio Beserra de Lima",
        "ramal": 4145,
        "email": "joaosergio.lima@aeb.gov.br",
        "Unidade": "GAB",
        "nome_unidade": "Gabinete",
        "cargo": "Agente Administrativo"
    },
    {
        "nome": "Jonas Gabriel Silva Santos",
        "ramal": 4171,
        "email": "jonas.silva@aeb.gov.br",
        "Unidade": "CTI",
        "nome_unidade": "Coordenação de Tecnologia da Informação",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "José Estevão Gomes",
        "ramal": 4071,
        "email": "jose.gomes@aeb.gov.br",
        "Unidade": "DIAP",
        "nome_unidade": "Divisão de Almoxarifado e Patrimônio",
        "cargo": "Auxiliar de Serviços Gerais"
    },
    {
        "nome": "Josival Lúcio de Sousa",
        "ramal": 4119,
        "email": "josival.sousa@aeb.gov.br",
        "Unidade": "DCAD",
        "nome_unidade": "Divisão de Cadastro",
        "cargo": "Datilógrafo"
    },
    {
        "nome": "Julliana dos Santos Costa",
        "ramal": 4199,
        "email": "juliana.santos@aeb.gov.br",
        "Unidade": "DEDH",
        "nome_unidade": "Divisão Estratégica de Desenvolvimento Humano",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Junio Felicio de Souza",
        "ramal": 4071,
        "email": "junio.souza@aeb.gov.br",
        "Unidade": "DIAP",
        "nome_unidade": "Divisão de Almoxarifado e Patrimônio",
        "cargo": "Auxiliar de Serviços Gerais"
    },
    {
        "nome": "Kaio César Florencio de Souza",
        "ramal": 4122,
        "email": "kaio.souza@aeb.gov.br",
        "Unidade": "CSS",
        "nome_unidade": "Coordenação de Segmento Solo",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Kaio da Silva Pontes",
        "ramal": 4147,
        "email": "kaio.pontes@aeb.gov.br",
        "Unidade": "CTI",
        "nome_unidade": "Coordenação de Tecnologia da Informação",
        "cargo": "Coordenador"
    },
    {
        "nome": "Karollyne Gomes Lima",
        "ramal": 4333,
        "email": "karollyne.lima@aeb.gov.br",
        "Unidade": "URMA",
        "nome_unidade": "Unidade Regional de Alcântara - MA",
        "cargo": "Estagiário"
    },
    {
        "nome": "Larissa Ribeiro Alves",
        "ramal": 4128,
        "email": "larissa.alves@aeb.gov.br",
        "Unidade": "DCONT",
        "nome_unidade": "Divisão de Contratações",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Layanne Eleutério Santana Guimarães",
        "ramal": 4025,
        "email": "layanne.guimaraes@aeb.gov.br",
        "Unidade": "DGEP",
        "nome_unidade": "Diretoria de Gestão de Portfólio",
        "cargo": "Assessor Tecnico"
    },
    {
        "nome": "Leandro Ribeiro Reis",
        "ramal": 4055,
        "email": "leandro.reis@aeb.gov.br",
        "Unidade": "DGEP",
        "nome_unidade": "Diretoria de Gestão de Portfólio",
        "cargo": "Tecnologista"
    },
    {
        "nome": "Leila Maria Garcia Fonseca",
        "ramal": 4060,
        "email": "leila.fonseca@aeb.gov.br",
        "Unidade": "CEN",
        "nome_unidade": "Coordenação de Estudo Estratégicos e Novos Negócios",
        "cargo": "Coordenador"
    },
    {
        "nome": "Leonardo Bezerra de Oliveira",
        "ramal": 4887,
        "email": "leonardo.bezerra@aeb.gov.br",
        "Unidade": "DPOA",
        "nome_unidade": "Diretoria de Planejamento, Orçamento e Administração",
        "cargo": "Encarregado"
    },
    {
        "nome": "Leticia Vilani Morosino",
        "ramal": 4183,
        "email": "leticia.morosino@aeb.gov.br",
        "Unidade": "GAB",
        "nome_unidade": "Gabinete",
        "cargo": "Chefe de Gabinete"
    },
    {
        "nome": "Lidiane Simões Caceres",
        "ramal": 4353,
        "email": "lidiane.caceres@aeb.gov.br",
        "Unidade": "URRN",
        "nome_unidade": "Unidade Regional de Natal - RN",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Louyse Maria Garcia Lopes",
        "ramal": 4125,
        "email": "louyse.lopes@aeb.gov.br",
        "Unidade": "CVL",
        "nome_unidade": "Coordenação de Veículos Lançadores",
        "cargo": "Estagiário"
    },
    {
        "nome": "Luana Beatriz Nascimento da Silva",
        "ramal": 4022,
        "email": "luana.silva@aeb.gov.br",
        "Unidade": "CGP",
        "nome_unidade": "Coordenação de Gestão de Pessoas",
        "cargo": "Estagiário"
    },
    {
        "nome": "Lucas Bispo Cavalcante",
        "ramal": 4136,
        "email": "lucas.cavalcante@aeb.gov.br",
        "Unidade": "CGP",
        "nome_unidade": "Coordenação de Gestão de Pessoas",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Luciana Guedes Cotrim da Silva",
        "ramal": 4035,
        "email": "luciana.guedes@aeb.gov.br",
        "Unidade": "CCS",
        "nome_unidade": "Coordenação de Comunicação Social",
        "cargo": "Coordenador"
    },
    {
        "nome": "Luisa Barbosa Alves",
        "ramal": 4157,
        "email": "luisa.alves@aeb.gov.br",
        "Unidade": "PROT",
        "nome_unidade": "Seção de Protocolo",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Luisa Maia Rezende Aguiar",
        "ramal": 4114,
        "email": "luisa.aguiar@aeb.gov.br",
        "Unidade": "CTI",
        "nome_unidade": "Coordenação de Tecnologia da Informação",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Luis Fellipe Alves de Oliveira",
        "ramal": 4080,
        "email": "luis.fellipe@aeb.gov.br",
        "Unidade": "CDT",
        "nome_unidade": "Coordenação de Desenvolvimento de Competências e Tecnologia",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Luis Gustavo Pereira de Oliveira",
        "ramal": 4123,
        "email": "luis.oliveira@aeb.gov.br",
        "Unidade": "CMA",
        "nome_unidade": "Coordenação de Monitoramento e Avaliação",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Luiz Gustavo Sá Gabriel da Silva",
        "ramal": 4357,
        "email": "luiz.silva@aeb.gov.br",
        "Unidade": "URRN",
        "nome_unidade": "Unidade Regional de Natal - RN",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Manuella OIiveira Nascimento",
        "ramal": 4159,
        "email": "manuella.nascimento@aeb.gov.br",
        "Unidade": "DSG",
        "nome_unidade": "Divisão de Serviços Gerais",
        "cargo": "Analista em Ciência e Tecnologia"
    },
    {
        "nome": "Manuella Oliveira Nascimento",
        "ramal": 4159,
        "email": "manuella.nascimento@aeb.gov.br",
        "Unidade": "COAD",
        "nome_unidade": "Coordenação de Administração",
        "cargo": "Analista em Ciência e Tecnologia"
    },
    {
        "nome": "Marcelo Rocha de Cerqueira",
        "ramal": 4003,
        "email": "marcelo.cerqueira@aeb.gov.br",
        "Unidade": "DEOF",
        "nome_unidade": "Divisão de Execução Orçamentária e Financeira",
        "cargo": "Assistente em Ciência e Tecnologia"
    },
    {
        "nome": "Márcia Alvarenga dos Santos",
        "ramal": 4185,
        "email": "marcia.alvarenga@aeb.gov.br",
        "Unidade": "ACI",
        "nome_unidade": "Assessoria de Cooperação Internacional",
        "cargo": "Chefe de Assessoria"
    },
    {
        "nome": "Marcio Akira Harada",
        "ramal": 4150,
        "email": "marcio.akira@aeb.gov.br",
        "Unidade": "CMA",
        "nome_unidade": "Coordenação de Monitoramento e Avaliação",
        "cargo": "Agente Administrativo"
    },
    {
        "nome": "Marco Antonio Chamon",
        "ramal": 4190,
        "email": "marco.chamon@aeb.gov.br",
        "Unidade": "PRE",
        "nome_unidade": "Presidência",
        "cargo": "Presidente"
    },
    {
        "nome": "Marcos Vinícius Almeida Cruvinel",
        "ramal": 4028,
        "email": "marcos.cruvinel@aeb.gov.br",
        "Unidade": "DCONT",
        "nome_unidade": "Divisão de Contratações",
        "cargo": "Chefe de Divisão"
    },
    {
        "nome": "Marcus Vinícius da Silva Oliveira",
        "ramal": 4074,
        "email": "marcus.oliveira@aeb.gov.br",
        "Unidade": "ACI",
        "nome_unidade": "Assessoria de Cooperação Internacional",
        "cargo": "Analista em Ciência e Tecnologia"
    },
    {
        "nome": "Maria de Lurdes Catto Ribeiro e Oliveira",
        "ramal": 4440,
        "email": "maria.ribeiro@aeb.gov.br",
        "Unidade": "ACI",
        "nome_unidade": "Assessoria de Cooperação Internacional",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Maria Eduarda Borges Barbosa",
        "ramal": 4883,
        "email": "maria.barbosa@aeb.gov.br",
        "Unidade": "DCONT",
        "nome_unidade": "Divisão de Contratações",
        "cargo": "Estagiário"
    },
    {
        "nome": "Maria Emília Mello Gomes",
        "ramal": 4024,
        "email": "emiliamgomes@aeb.gov.br",
        "Unidade": "ARI",
        "nome_unidade": "Assessoria de Relações Institucionais e Comunicação",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Matheus de Araújo Taveira",
        "ramal": 4031,
        "email": "matheus.taveira@aeb.gov.br",
        "Unidade": "CTI",
        "nome_unidade": "Coordenação de Tecnologia da Informação",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Michelly Sampaio Gomes de Morais",
        "ramal": 4040,
        "email": "michelly@aeb.gov.br",
        "Unidade": "PRE",
        "nome_unidade": "Presidência",
        "cargo": "Secretário Executivo"
    },
    {
        "nome": "Milena Cristina Ribeiro Moraes",
        "ramal": 4331,
        "email": "milena.moraes@aeb.gov.br",
        "Unidade": "URMA",
        "nome_unidade": "Unidade Regional de Alcântara - MA",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Milton César Disegna de Souza Leite",
        "ramal": 4106,
        "email": "milton.leite@aeb.gov.br",
        "Unidade": "DPSC",
        "nome_unidade": "Divisão de Projetos e Soluções Corporativas",
        "cargo": "Analista em Ciência e Tecnologia"
    },
    {
        "nome": "Mônica Elizabeth Rocha de Oliveira",
        "ramal": 4314,
        "email": "monica.rocha@aeb.gov.br",
        "Unidade": "URSJC",
        "nome_unidade": "Unidade Regional de São José dos Campos - SP",
        "cargo": "Analista em Ciência e Tecnologia"
    },
    {
        "nome": "Morgana Maria de Amorim Gomes Pedrosa",
        "ramal": 4078,
        "email": "morgana.pedrosa@aeb.gov.br",
        "Unidade": "OUV",
        "nome_unidade": "Coordenação de Ouvidoria e Acesso à Informação",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Mykarla Xavier Emerenciano",
        "ramal": 4356,
        "email": "mykarla.emerenciano@aeb.gov.br",
        "Unidade": "URRN",
        "nome_unidade": "Unidade Regional de Natal - RN",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Nayara Bárbara de Souza Campos",
        "ramal": 4169,
        "email": "nayara.campos@aeb.gov.br",
        "Unidade": "DIPA",
        "nome_unidade": "Divisão de Planejamento de Aquisições",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Neil Medeiros",
        "ramal": 4077,
        "email": "neil.medeiros@aeb.gov.br",
        "Unidade": "CSA",
        "nome_unidade": "Coordenação de Satélites e Aplicações",
        "cargo": "Assistente em Ciência e Tecnologia"
    },
    {
        "nome": "Pamela Mayara Fernandes Nunes",
        "ramal": 4115,
        "email": "pamela.fernandes@aeb.gov.br",
        "Unidade": "DGSE",
        "nome_unidade": "Diretoria de Governança do Setor Espacial",
        "cargo": "Assessor Tecnico"
    },
    {
        "nome": "Paolo Gessini",
        "ramal": 4194,
        "email": "paolo.gessini@aeb.gov.br",
        "Unidade": "DIEN",
        "nome_unidade": "Diretoria de Inteligência Estratégica e Novos Negócios",
        "cargo": "Diretor"
    },
    {
        "nome": "Paulo Eduardo Rocha Pinto",
        "ramal": 4085,
        "email": "paulo.eduardo@aeb.gov.br",
        "Unidade": "COF",
        "nome_unidade": "Coordenação de Orçamento e Finanças",
        "cargo": "Agente Administrativo"
    },
    {
        "nome": "Paulo Estevão de Oliveira",
        "ramal": 4083,
        "email": "paulo.oliveira@aeb.gov.br",
        "Unidade": "CMA",
        "nome_unidade": "Coordenação de Monitoramento e Avaliação",
        "cargo": "Assistente em Ciência e Tecnologia"
    },
    {
        "nome": "Paulo Griese Brunet",
        "ramal": 4325,
        "email": "paulo.brunet@aeb.gov.br",
        "Unidade": "ARI",
        "nome_unidade": "Assessoria de Relações Institucionais e Comunicação",
        "cargo": "Analista em Ciência e Tecnologia"
    },
    {
        "nome": "Pedro Vinícius Lopes dos Santos",
        "ramal": 4186,
        "email": "pedro.santos@aeb.gov.br",
        "Unidade": "DIAP",
        "nome_unidade": "Divisão de Almoxarifado e Patrimônio",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Priscila Hardman Rodrigues de Carvalho",
        "ramal": 4130,
        "email": "priscila.carvalho@aeb.gov.br",
        "Unidade": "GAB",
        "nome_unidade": "Gabinete",
        "cargo": "Assistente em Ciência e Tecnologia"
    },
    {
        "nome": "Priscilla Andressa de Sousa Silva",
        "ramal": 4322,
        "email": "priscilla.silva@aeb.gov.br",
        "Unidade": "DGEP",
        "nome_unidade": "Diretoria de Gestão de Portfólio",
        "cargo": "Tecnologista"
    },
    {
        "nome": "Quéren Hapuque Pereira Torres",
        "ramal": 4039,
        "email": "queren.torres@aeb.gov.br",
        "Unidade": "CEN",
        "nome_unidade": "Coordenação de Estudo Estratégicos e Novos Negócios",
        "cargo": "Estagiário"
    },
    {
        "nome": "Renata Felippelli Maia",
        "ramal": 4192,
        "email": "renata.maia@aeb.gov.br",
        "Unidade": "CGP",
        "nome_unidade": "Coordenação de Gestão de Pessoas",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Renato José de Sousa",
        "ramal": 4061,
        "email": "renato@aeb.gov.br",
        "Unidade": "DCON",
        "nome_unidade": "Divisão de Contabilidade",
        "cargo": "Chefe de Divisão"
    },
    {
        "nome": "Riany Melo Ximenes",
        "ramal": 4016,
        "email": "riany.ximenes@aeb.gov.br",
        "Unidade": "DIPA",
        "nome_unidade": "Divisão de Planejamento de Aquisições",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Ricardo Pereira Nunes Santos",
        "ramal": 4020,
        "email": "ricardo.santos@aeb.gov.br",
        "Unidade": "DPSC",
        "nome_unidade": "Divisão de Projetos e Soluções Corporativas",
        "cargo": "Chefe de Divisão"
    },
    {
        "nome": "Roberto Alves Quental Junior",
        "ramal": 4317,
        "email": "roberto.junior@aeb.gov.br",
        "Unidade": "CPP",
        "nome_unidade": "Coordenação de Politicas e Programas",
        "cargo": "Tecnologista"
    },
    {
        "nome": "Roberto Carlos Andrade",
        "ramal": 4187,
        "email": "roberto.andrade@aeb.gov.br",
        "Unidade": "AUDIN",
        "nome_unidade": "Auditoria Interna",
        "cargo": "Auditor-Chefe"
    },
    {
        "nome": "Roberto Diniz Ramalho da Rocha",
        "ramal": 4009,
        "email": "roberto.rocha@aeb.gov.br",
        "Unidade": "DGSE",
        "nome_unidade": "Diretoria de Governança do Setor Espacial",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Rodrigo Alves de Lima",
        "ramal": 4181,
        "email": "rodrigo.lima@aeb.gov.br",
        "Unidade": "CGP",
        "nome_unidade": "Coordenação de Gestão de Pessoas",
        "cargo": "Assistente em Ciência e Tecnologia"
    },
    {
        "nome": "Rodrigo Batagello",
        "ramal": 4318,
        "email": "rodrigo.batagello@aeb.gov.br",
        "Unidade": "GAB",
        "nome_unidade": "Gabinete",
        "cargo": "Analista em Ciência e Tecnologia"
    },
    {
        "nome": "Rodrigo Leonardi",
        "ramal": 4179,
        "email": "rodrigo.leonardi@aeb.gov.br",
        "Unidade": "DGEP",
        "nome_unidade": "Diretoria de Gestão de Portfólio",
        "cargo": "Tecnologista"
    },
    {
        "nome": "Rogério Luiz Veríssimo Cruz",
        "ramal": 4167,
        "email": "rogerio.cruz@aeb.gov.br",
        "Unidade": "DGSE",
        "nome_unidade": "Diretoria de Governança do Setor Espacial",
        "cargo": "Diretor"
    },
    {
        "nome": "Rose Maria do Nascimento",
        "ramal": 4099,
        "email": "rose@aeb.gov.br",
        "Unidade": "SAAG",
        "nome_unidade": "Seção de Assistência Administrativa",
        "cargo": "Agente Administrativo"
    },
    {
        "nome": "Rosiane dos Reis Nascimento",
        "ramal": 4036,
        "email": "rosiane.nascimento@aeb.gov.br",
        "Unidade": "GAB",
        "nome_unidade": "Gabinete",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Samara Bezerra Dias",
        "ramal": 4104,
        "email": "samara.dias@aeb.gov.br",
        "Unidade": "CGP",
        "nome_unidade": "Coordenação de Gestão de Pessoas",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Sara Salsa Papaleo",
        "ramal": 4330,
        "email": "sara.papaleo@aeb.gov.br",
        "Unidade": "CGP",
        "nome_unidade": "Coordenação de Gestão de Pessoas",
        "cargo": "Analista em Ciência e Tecnologia"
    },
    {
        "nome": "Shayane Vieira Guerra",
        "ramal": 4048,
        "email": "shayane.guerra@aeb.gov.br",
        "Unidade": "DGSE",
        "nome_unidade": "Diretoria de Governança do Setor Espacial",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Shennara dos Santos Ramadan",
        "ramal": 4151,
        "email": "shennara.ramadan@aeb.gov.br",
        "Unidade": "CEG",
        "nome_unidade": "Coordenação de Estruturação e Governança",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Silmara Vieira De Oliveira",
        "ramal": 4037,
        "email": "silmara.oliveira@aeb.gov.br",
        "Unidade": "ARI",
        "nome_unidade": "Assessoria de Relações Institucionais e Comunicação",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Simonny Valéria Soares",
        "ramal": 4137,
        "email": "simonny.soares@aeb.gov.br",
        "Unidade": "CPP",
        "nome_unidade": "Coordenação de Politicas e Programas",
        "cargo": "Analista em Ciência e Tecnologia"
    },
    {
        "nome": "Sonia Maria Ferreira dos Santos",
        "ramal": 4069,
        "email": "sonia.santos@aeb.gov.br",
        "Unidade": "DSG",
        "nome_unidade": "Divisão de Serviços Gerais",
        "cargo": "Analista em Ciência e Tecnologia"
    },
    {
        "nome": "Stéfany de Castro Queiroz",
        "ramal": 4030,
        "email": "stefany.queiroz@aeb.gov.br",
        "Unidade": "COF",
        "nome_unidade": "Coordenação de Orçamento e Finanças",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Suiane da Costa",
        "ramal": 4182,
        "email": "suiane.costa@aeb.gov.br",
        "Unidade": "DEDH",
        "nome_unidade": "Divisão Estratégica de Desenvolvimento Humano",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Tânia Eduarda Beserra da Costa",
        "ramal": 4021,
        "email": "tania.costa@aeb.gov.br",
        "Unidade": "DAI",
        "nome_unidade": "Divisão de Apoio Institucional",
        "cargo": "Chefe de Divisão"
    },
    {
        "nome": "Thaisa Alves Pereira",
        "ramal": 4066,
        "email": "thaisa.pereira@aeb.gov.br",
        "Unidade": "COAD",
        "nome_unidade": "Coordenação de Administração",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Thaynar Andrade Dos Santos",
        "ramal": 4045,
        "email": "thaynar.santos@aeb.gov.br",
        "Unidade": "CGP",
        "nome_unidade": "Coordenação de Gestão de Pessoas",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Thiago Romeiro Fidalgo de Sousa",
        "ramal": 4227,
        "email": "thiago.sousa@aeb.gov.br",
        "Unidade": "CCS",
        "nome_unidade": "Coordenação de Comunicação Social",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Valéria Sousa de Negreiros",
        "ramal": 4160,
        "email": "valeria.negreiros@aeb.gov.br",
        "Unidade": "COAD",
        "nome_unidade": "Coordenação de Administração",
        "cargo": "Coordenador"
    },
    {
        "nome": "Vanessa Murta Rezende",
        "ramal": 4191,
        "email": "vanessa.rezende@aeb.gov.br",
        "Unidade": "DPOA",
        "nome_unidade": "Diretoria de Planejamento, Orçamento e Administração",
        "cargo": "Diretor"
    },
    {
        "nome": "Vitor José Ferreira",
        "ramal": 4054,
        "email": "victor.ferreira@aeb.gov.br",
        "Unidade": "COF",
        "nome_unidade": "Coordenação de Orçamento e Finanças",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Wallace de Oliveira Ferreira",
        "ramal": 4011,
        "email": "wallace.ferreira@aeb.gov.br",
        "Unidade": "CTI",
        "nome_unidade": "Coordenação de Tecnologia da Informação",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Wallerya Leandra dos Santos",
        "ramal": 4050,
        "email": "wallerya.santos@aeb.gov.br",
        "Unidade": "DGEP",
        "nome_unidade": "Diretoria de Gestão de Portfólio",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Wando Wellinton Pereira de Sá",
        "ramal": 4012,
        "email": "wando.sa@aeb.gov.br",
        "Unidade": "CGP",
        "nome_unidade": "Coordenação de Gestão de Pessoas",
        "cargo": "Assistente em Ciência e Tecnologia"
    },
    {
        "nome": "Wellesson Emerson Duarte de Andrade",
        "ramal": 4355,
        "email": "wellesson.andrade@aeb.gov.br",
        "Unidade": "URRN",
        "nome_unidade": "Unidade Regional de Natal - RN",
        "cargo": "Assistente Administrativo"
    },
    {
        "nome": "Zildene Sena da Cunha",
        "ramal": 4090,
        "email": "zildene.cunha@aeb.gov.br",
        "Unidade": "COF",
        "nome_unidade": "Coordenação de Orçamento e Finanças",
        "cargo": "Assistente Administrativo"
    }
];

// Add unique ID to each record as matricula is missing in new data set
export const INITIAL_DATA: IEmployee[] = RAW_DATA.map((emp, index) => ({
    ...emp,
    id: `emp-${index}-${Date.now()}`
}));