/* Dados do PET Matemática UFU — edite aqui para atualizar o site */
const slugify = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/* papel: tutor | bolsista | nao-bolsista | ex-tutor | ex-petiano */
const PESSOAS = [
  { nome: "Germano Abud de Rezende", titulo: "Prof. Dr.", papel: "tutor", email: "germano.abud@ufu.br" },

  { nome: "Amanda Florentino de Araujo", papel: "bolsista", inicio: "03/2024", email: "amanda.florentino01@ufu.br" },
  { nome: "Elmira Rosa Silva de Melo", papel: "bolsista", inicio: "12/2022", email: "elmira.rosa@ufu.br" },
  { nome: "Enrique Barbosa Oliveira", papel: "bolsista", inicio: "03/2024", email: "enriboliveira@ufu.br" },
  { nome: "Gabriel Melo Gomes Pereira", papel: "bolsista", inicio: "12/2022", email: "gabrielmelogpereira@gmail.com" },
  { nome: "Gabriela Alonso Pereira Badiglian", papel: "bolsista", inicio: "04/2025", email: "gabriela.badiglian@ufu.br" },
  { nome: "Gustavo Zago Barbosa", papel: "bolsista", inicio: "04/2025", email: "gustavo.barbosa2@ufu.br" },
  { nome: "Joangelo Marins Alves", papel: "bolsista", inicio: "03/2024", email: "joangelo@ufu.br" },
  { nome: "Kaic Porfírio Almeida", papel: "bolsista", inicio: "03/2024", email: "kaic.almeida@ufu.br" },
  { nome: "Thamires Sartori Pereira", papel: "bolsista", inicio: "03/2024", email: "thamires.sartori@ufu.br" },
  { nome: "Theo Marques Rodrigues Teófilo", papel: "bolsista", inicio: "04/2025", email: "theo.teofilo@ufu.br" },
  { nome: "Ryan Gabriel Devoti Peres", papel: "bolsista", inicio: "07/2026", email: "ryan.peres@ufu.br" },

  { nome: "Luana Feitoza Groetares Medeiros Barbosa", papel: "nao-bolsista", inicio: "07/2026", email: "luana_barbosa@ufu.br" },
  { nome: "Isabela Oliveira Carvalho", papel: "nao-bolsista", inicio: "07/2026", email: "isaolicar@ufu.br" },
  { nome: "Jefferson Hunt Ferreira do Amaral", papel: "nao-bolsista", inicio: "07/2026", email: "jefferson.amaral@ufu.br" },
  { nome: "Luiz Felipe Andrade Dos Reis", papel: "nao-bolsista", inicio: "07/2026", email: "luizfelipe2588@ufu.br" },

  { nome: "Marcus Augusto Bronzi", papel: "ex-tutor", inicio: "01/2020", fim: "01/2026" },
  { nome: "Elisa Regina dos Santos", papel: "ex-tutor", inicio: "08/2016", fim: "01/2020" },
  { nome: "Marcos Antônio da Câmara", papel: "ex-tutor", inicio: "08/2004", fim: "07/2016" },
  { nome: "César Guilherme de Almeida", papel: "ex-tutor", inicio: "08/2003", fim: "07/2005" },
  { nome: "Walter dos Santos Motta Junior", papel: "ex-tutor", inicio: "01/1999", fim: "07/2003" },
  { nome: "Geraldo Márcio de Azevedo Botelho", papel: "ex-tutor", inicio: "08/1996", fim: "12/1998" },
  { nome: "Luiz Alberto Duran Salomão", papel: "ex-tutor", inicio: "06/1994", fim: "07/1996" },
  { nome: "Luis Antônio Benedetti", papel: "ex-tutor", inicio: "04/1992", fim: "05/1994" },

  { nome: "Robert Vieira de Araujo", papel: "ex-petiano", inicio: "04/2023", fim: "07/2026" },
  { nome: "Carolina Silva Alves", papel: "ex-petiano", inicio: "04/2023", fim: "03/2026" },
  { nome: "Lorena Bezerra de Almeida", papel: "ex-petiano", inicio: "12/2022", fim: "03/2026" },
  { nome: "Inaya Faria Nomura", papel: "ex-petiano", inicio: "03/2024", fim: "03/2026" },
  { nome: "Fernando Henrique Vital Filho", papel: "ex-petiano", inicio: "04/2023", fim: "01/2025" },
  { nome: "Andréia Silva Figueredo", papel: "ex-petiano", inicio: "06/2022", fim: "05/2024" },
  { nome: "Fernanda de Andrade Flor", papel: "ex-petiano", inicio: "09/2019", fim: "04/2024" },
  { nome: "Victor Cruz Borges", papel: "ex-petiano", inicio: "07/2019", fim: "02/2024" },
  { nome: "Mateus Fernando Araújo Silva", papel: "ex-petiano", inicio: "07/2021", fim: "02/2024" },
  { nome: "Giovanna Soares Vieira", papel: "ex-petiano", inicio: "04/2023", fim: "01/2024" },
  { nome: "Dara Figueira Moraes", papel: "ex-petiano", inicio: "06/2022", fim: "01/2024" },
  { nome: "Julia Bernardes Coelho", papel: "ex-petiano", inicio: "03/2019", fim: "06/2023" },
  { nome: "Anna Julia Reliquias da Cunha", papel: "ex-petiano", inicio: "12/2022", fim: "06/2023" },
  { nome: "Dhara Cristina de Freitas Lago Grande", papel: "ex-petiano", inicio: "07/2017", fim: "03/2023" },
  { nome: "Guilherme Daniel Nogueira", papel: "ex-petiano", inicio: "02/2021", fim: "03/2023" },
  { nome: "Marcos Gervásio Da Silva Júnior", papel: "ex-petiano", inicio: "08/2019", fim: "03/2023" },
  { nome: "Samir de Santi", papel: "ex-petiano", inicio: "09/2021", fim: "01/2023" },
  { nome: "Roney Andrade da Silva", papel: "ex-petiano", inicio: "12/2020", fim: "10/2022" },
  { nome: "Laura Barbosa Goulart", papel: "ex-petiano", inicio: "12/2020", fim: "10/2022" },
  { nome: "Victor Rodrigues Silva", papel: "ex-petiano", inicio: "12/2020", fim: "09/2022" },
  { nome: "Leonardo Henrique Soria", papel: "ex-petiano", inicio: "07/2021", fim: "12/2021" },
  { nome: "Ana Laura Mendonça Marangoni", papel: "ex-petiano", inicio: "05/2018", fim: "09/2021" },
  { nome: "Gabriel Simão Mucci", papel: "ex-petiano", inicio: "07/2019", fim: "05/2021" },
  { nome: "Tiago Aprigio Bezerra Meireles", papel: "ex-petiano", inicio: "05/2017", fim: "12/2020" },
  { nome: "Gabriela Gomes Gularte", papel: "ex-petiano", inicio: "07/2017", fim: "09/2020" }
].map(p => ({ ...p, id: slugify(p.nome), foto: "fotos/" + slugify(p.nome) + ".jpg" }));

/* area: pura | apl | edu   ·   grupo: atual (pesquisas em andamento) | ex (pesquisas anteriores) */
const PESQUISAS = [
  { titulo: "Geometrias Não Euclidianas: Grafos e a construção teórica de um braço robótico", estudante: "Enrique Barbosa Oliveira", orientador: "Túlio Vales Deslandes Ferreira", area: "apl", grupo: "atual" },
  { titulo: "Irracionalidade de Números Bem Conhecidos", estudante: "Robert Vieira de Araujo", orientador: "Victor Gonzalo Lopez Neumann", area: "pura", grupo: "atual" },
  { titulo: "O Ensino de Matemática para Estudantes com Síndrome de Down", estudante: "Carolina Silva Alves", orientador: "Ana Cláudia Molina Zaqueu Xavier", area: "edu", grupo: "atual" },
  { titulo: "Clássicos da Teoria Topológica de Coincidências", estudante: "Kaic Porfírio Almeida", orientador: "Marcio Colombo Fenille", area: "pura", grupo: "atual" },
  { titulo: "Tecendo Histórias e Desafios da Implementação da Educação Inclusiva no Brasil", estudante: "Inaya Faria Nomura", orientador: "Ana Cláudia Molina Zaqueu Xavier", area: "edu", grupo: "atual" },
  { titulo: "Classificação e Construção Dinâmica dos Poliedros de Catalan no Aplicativo GeoGebra", estudante: "Amanda Florentino de Araujo", orientador: "Edson Agustini", area: "pura", grupo: "atual" },
  { titulo: "Explorando Teoremas de Ponto Fixo em Espaços Métricos e suas Aplicações Práticas", estudante: "Joangelo Marins Alves", orientador: "Ana Paula Tremura Galves", area: "pura", grupo: "atual" },
  { titulo: "Estudo e Implementação Computacional do Método das Linhas para Resolver a Equação de Difusão Unidimensional", estudante: "Thamires Sartori Pereira", orientador: "Santos Alberto Enriquez Remigio", area: "apl", grupo: "atual" },
  { titulo: "Introdução à Teoria de Reticulados de Banach", estudante: "Lorena Bezerra de Almeida", orientador: "Elisa Regina dos Santos", area: "pura", grupo: "atual" },
  { titulo: "Cálculo Analítico e Numérico dos Autovalores e Autovetores de Matrizes", estudante: "Gabriel Melo Gomes Pereira", orientador: "Santos Alberto Enriquez Remigio", area: "apl", grupo: "atual" },
  { titulo: "Funções contínuas que não possuem derivada em nenhum ponto", estudante: "Elmira Rosa Silva de Melo", orientador: "Elisa Regina dos Santos", area: "pura", grupo: "atual" },

  { titulo: "Geometrias Não Euclidianas: a Geometria da Relatividade e aplicações", estudante: "Fernando Henrique Vital Filho", orientador: "Edson Agustini e Gabriel Teófilo Dias Pedrosa", area: "pura", grupo: "ex" },
  { titulo: "Dicionário de Álgebra-Geometria", estudante: "Victor Cruz Borges", orientador: "Victor Gonzalo Lopez Neumann", area: "pura", grupo: "ex" },
  { titulo: "Modelo Descrito por Equações Diferenciais Fracionárias", estudante: "Fernanda de Andrade Flor", orientador: "Rafael Antônio Rossato", area: "apl", grupo: "ex" },
  { titulo: "Módulos e Ends de Grupos", estudante: "Mateus Fernando Araújo Silva", orientador: "Francielle Rodrigues de Castro Coelho", area: "pura", grupo: "ex" },
  { titulo: "Ensinando e Aprendendo Matemática com Arte", estudante: "Dara Figueira Moraes", orientador: "Marcus Augusto Bronzi", area: "edu", grupo: "ex" },
  { titulo: "Uma Revisão Sobre Pesquisas Brasileiras que Abordam o Ensino de Matemática em Escolas Rurais", estudante: "Andréia Silva Figueredo", orientador: "Douglas Marin", area: "edu", grupo: "ex" },
  { titulo: "Sobre Espaços Contráteis", estudante: "Marcos Gervásio Da Silva Júnior", orientador: "Lígia Laís Fêmina", area: "pura", grupo: "ex" },
  { titulo: "Sistemas de Controle em Grupos de Lie Lineares", estudante: "Dhara Cristina de Freitas Lago Grande", orientador: "Luciana Aparecida Alves", area: "pura", grupo: "ex" },
  { titulo: "Raízes Polinomiais e Origamis: o Método de Lill", estudante: "Roney Andrade da Silva", orientador: "Germano Abud de Rezende", area: "pura", grupo: "ex" },
  { titulo: "Período 3 implica caos e uma sequência de Fibonacci", estudante: "Guilherme Daniel Nogueira", orientador: "Jean Venato Santos", area: "pura", grupo: "ex" },
  { titulo: "Teoremas de Sylow e aplicações", estudante: "Victor Rodrigues Silva", orientador: "Adriana Rodrigues da Silva", area: "pura", grupo: "ex" },
  { titulo: "Classificação de cônicas e quádricas", estudante: "Laura Barbosa Goulart", orientador: "Adriana Rodrigues da Silva", area: "pura", grupo: "ex" },
  { titulo: "Sistemas dinâmicos hiperbólicos: primeiros teoremas", estudante: "Leonardo Henrique Soria", orientador: "Marcus Augusto Bronzi", area: "pura", grupo: "ex" },
  { titulo: "Introdução à Análise Funcional", estudante: "Ana Laura Mendonça Marangoni", orientador: "Fábio José Bertoloto", area: "pura", grupo: "ex" },
  { titulo: "Introdução à Teoria de Homotopia e à Teoria de Homologia Singular", estudante: "Alef Alves Fidelis", orientador: "Francielle Rodrigues de Castro Coelho", area: "pura", grupo: "ex" },
  { titulo: "Álgebra Comutativa com uma Introdução à Teoria de Códigos", estudante: "Victor Cruz Borges", orientador: "Cícero Carvalho", area: "pura", grupo: "ex" },
  { titulo: "Aspectos analíticos e algébricos dos números primos", estudante: "Fernanda de Andrade Flor", orientador: "Victor Gonzalo Lopez Neumann", area: "pura", grupo: "ex" },
  { titulo: "Quasegrupos, loops e loops de Moufang", estudante: "Gabriel Simão Mucci", orientador: "Dylene Agda Souza de Barros", area: "pura", grupo: "ex" },
  { titulo: "Quasedeterminantes e os teoremas de Bezout e Vieta para anéis não-comutativos", estudante: "Julia Bernardes Coelho", orientador: "Dylene Agda Souza de Barros", area: "pura", grupo: "ex" }
];

const AREAS = { pura: ["PURA", "t-pura", "Matemática Pura"], apl: ["APLIC", "t-apl", "Matemática Aplicada"], edu: ["EDUC", "t-edu", "Educação Matemática"] };
const PAPEIS = { "tutor": "Tutor", "bolsista": "Petiano bolsista", "nao-bolsista": "Petiano não-bolsista", "ex-tutor": "Ex-tutor", "ex-petiano": "Ex-petiano" };
const pessoaPorNome = nome => PESSOAS.find(p => p.id === slugify(nome));
const linkPerfil = p => "integrante.html?id=" + p.id;
