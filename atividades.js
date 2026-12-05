/* Páginas das atividades do PET Matemática — edite aqui para atualizar.
   Cada bloco: {t:"titulo", p:"parágrafo"} | {t, lista:[...]} | {t, links:[[rotulo,url],...]} | {t, edicoes:[[nome,[[rotulo,url],...]],...]} */
const ATIVIDADES = [
  {
    id: "e-arte", nome: "ε - Arte", simbolo: "ε", tipo: "Integração",
    resumo: "Atividade mensal em que petianos apresentam algo de arte ou cultura ao grupo.",
    blocos: [
      { t: "Apresentação", p: "Realizar uma atividade em grupo que explore conceitos artísticos pode trazer vários benefícios, tanto para o aprendizado quanto para o desenvolvimento pessoal dos participantes. Colaboração, trocas de experiências e estímulo à criatividade são alguns desses benefícios. Nesse sentido, no último sábado do mês dois integrantes do grupo apresentam juntos algo artístico ou que envolva arte ou cultura para os outros petianos, podendo ser um trecho de filme, uma música, pintura ou desenhos, confecções de moda etc." }
    ],
    fotos: 3
  },
  {
    id: "apoio-academico", nome: "Apoio Acadêmico", simbolo: "∫", tipo: "Ensino",
    resumo: "Revisão de conteúdos da educação básica para quem está começando o curso.",
    blocos: [
      { t: "Apresentação", p: "Considerando a grande evasão e o alto número de reprovações observadas nos períodos iniciais do curso de graduação em Matemática da UFU, foi desenvolvido um projeto para auxiliar os graduandos dos primeiros períodos. A atividade consiste em encontros onde são discutidos os conteúdos de ensino fundamental e médio mais pertinentes para o desenvolvimento das disciplinas iniciais do curso, promovidos pelos professores do primeiro período." },
      { t: "Próxima edição", p: "Em breve mais informações!" }
    ],
    fotos: 0
  },
  {
    id: "cqd", nome: "Como Queríamos Demonstrar (CQD)", simbolo: "∎", tipo: "Ensino",
    resumo: "Grupos de estudo em três níveis, com apoio de professores do IME.",
    blocos: [
      { t: "Apresentação", p: "Tendo em vista que a graduação em Matemática possui disciplinas mais densas e teóricas, o CQD vem com a possibilidade de ajudar os alunos a compreenderem melhor esses cursos e se prepararem para apresentarem conteúdos gerais que são base para a matemática da pós-graduação, sendo cálculo/análise, álgebra linear e álgebra. O projeto conta com a parceria de professores do Instituto de Matemática e Estatística (IME) que auxiliam os petianos e não petianos convidados a estudarem os mais diversos conteúdos, divididos em 3 níveis." },
      { t: "Grupos do 1º semestre de 2026", lista: ["Nível 3: Preparação para a prova Extramuros"] }
    ],
    fotos: 0
  },
  {
    id: "jogos-de-tabuleiro", nome: "Jogos de Tabuleiros Modernos", simbolo: "♟", tipo: "Extensão",
    resumo: "Uma tarde de jogos de tabuleiro modernos aberta ao público, com a loja Mestre dos Jogos.",
    blocos: [
      { t: "Apresentação", p: "Os jogos de tabuleiro estão presentes na infância e adolescência de muitos. Jogos como War, Banco Imobiliário, Detetive, entre outros, são extremamente conhecidos e adorados no Brasil. De alguns anos para cá, os jogos de tabuleiro têm se tornado mais elaborados e mais populares. Estes são conhecidos como jogos de tabuleiros modernos. As temáticas dos jogos são extremamente diversificadas e o capricho com o visual e os detalhes se destacam, criando legiões de amantes de jogos. Tais jogos são uma forma divertida de trabalhar o raciocínio lógico." },
      { p: "O projeto consiste em uma tarde destinada a apresentar jogos de tabuleiro modernos para o público geral. Os jogos são disponibilizados pela loja Mestre dos Jogos, que, em parceria com o PET Matemática, disponibiliza monitores para auxiliar os participantes e garantir mais diversão." },
      { t: "Próxima edição", p: "Em breve mais informações!" }
    ],
    fotos: 3
  },
  {
    id: "mat-papo", nome: "Mat-Papo", simbolo: "💬", tipo: "Extensão",
    resumo: "Conversa informal entre estudantes e professores sobre a vida acadêmica.",
    blocos: [
      { t: "Apresentação", p: "O curso de Licenciatura/Bacharelado em Matemática da Universidade Federal de Uberlândia tem entrada de alunos duas vezes por ano e, nesse cenário, muitas vezes, os alunos ingressantes desconhecem os programas oferecidos pela Universidade e até mesmo não sabem como lidar com a pressão ocasionada por esta grande mudança, que é o ingresso em um mundo universitário. Com isso, o PET Matemática idealizou um evento onde alunos e professores pudessem interagir de maneira informal para discutir acerca de assuntos diversos que permeiam a vida acadêmica em suas diversas nuances. Desde 2023 o evento também tem abordado temas relacionados a ações afirmativas, tais como assédio a mulheres no meio acadêmico, educação inclusiva, dentre outros." },
      { t: "Próxima edição", p: "Em breve mais informações!" }
    ],
    fotos: 2, legendaFotos: "Introdução à Capoeira de Angola (2º semestre de 2025)"
  },
  {
    id: "math-meetings", nome: "Math Meetings", simbolo: "∞", tipo: "Integração",
    resumo: "Encontros mensais para praticar inglês com jogos e discussões.",
    blocos: [
      { t: "Apresentação", p: "A Língua Inglesa se faz bastante presente no mundo acadêmico, como em bibliografias presentes nas disciplinas e nas iniciações científicas, na participação em eventos internacionais, assistir videoaulas, documentários ou até mesmo filmes. Para complementar os estudos já desenvolvidos pelos integrantes do grupo, é proposta a atividade denominada Math Meetings, na qual os membros do grupo, por meio de discussões, jogos e outras propostas, estabelecem um contato a mais com o inglês. No último sábado de cada mês uma dupla de petianos é designada para organizar uma dinâmica que proponha interações na Língua Inglesa." }
    ],
    fotos: 2
  },
  {
    id: "minicurso-latex", nome: "Minicurso de LaTeX", simbolo: "TeX", tipo: "Ensino",
    resumo: "Curso anual de LaTeX aberto a toda a graduação da UFU, com apostila e modelos.",
    blocos: [
      { t: "Apresentação", p: "O LaTeX é um conjunto de macros para programas processadores de textos TeX, possibilitando a produção de textos e apresentações com alta qualidade visual, especialmente nas áreas de Matemática, Computação e Engenharias. Essa ferramenta é fundamental para elaborar textos matemáticos, e por isso o minicurso é realizado anualmente para toda a comunidade da UFU. Ministrado pelos alunos do PET que têm experiência com LaTeX, o curso tem como objetivo capacitar o grupo para conduzi-lo e torná-lo acessível a todos os alunos de graduação da Universidade Federal de Uberlândia." },
      { t: "Próxima edição", p: "Em breve mais informações!" },
      { t: "Apostila", links: [["Apostila do minicurso", "https://drive.google.com/file/d/19j02UdjQzCkFZngm2A4yZf1Kfkrs0HLq/view"]] },
      { t: "Primeiro dia", links: [["Exercícios", "https://pt.overleaf.com/read/ytncgckjcbrq"], ["Solução dos exercícios", "https://pt.overleaf.com/read/cbnwgxcdddgv"]] },
      { t: "Segundo dia", links: [["Anexos", "https://www.notion.so/Anexos-609c403788b74bf293c82ead0a3cadfb"], ["Resumo (PDF)", "https://drive.google.com/file/d/1uNPuggc-4lL55fL2H-3Ohf2oRXN8ShkX/view"], ["Slide (PDF)", "https://drive.google.com/file/d/1uOCiMZbz77GfALOJgeOnvtOsAOdNocqP/view"], ["Modelo de resumo Mostra IC", "https://pt.overleaf.com/read/pgpyvgxftssz"], ["Modelo de slides Mostra IC", "https://pt.overleaf.com/read/wzfmgdmzpfrb"], ["Slides mais simples", "https://pt.overleaf.com/read/jkjygnmhqrcw"], ["Slides melhores", "https://pt.overleaf.com/read/wdwpqnwwrwsc"], ["Resumo LaTeX", "https://pt.overleaf.com/read/twsrswpmvjcm"], ["Modelos Beamer", "https://www.overleaf.com/learn/latex/Beamer"]] }
    ],
    fotos: 0
  },
  {
    id: "monitoria-mpm", nome: "Monitoria PET Matemática (MPM)", simbolo: "?", tipo: "Ensino",
    resumo: "Plantões semanais de dúvidas sobre disciplinas da graduação.",
    blocos: [
      { t: "Apresentação", p: "Diante das dificuldades frequentemente encontradas pelos alunos durante o curso de Matemática, propomos a atividade MPM (Monitoria PET Matemática). Nela, os petianos reservam horários semanais para esclarecer dúvidas dos estudantes sobre as disciplinas da graduação. Embora o foco principal seja na graduação, recebemos alunos de todos os níveis de ensino." },
      { t: "Horários", lista: ["Quarta-feira: 15h às 16h", "Quinta-feira: 15h às 16h", "Sexta-feira: 10h às 11h", "Sala: 5S 200"] },
      { t: "Participe", links: [["Grupo do WhatsApp", "https://chat.whatsapp.com/EEQupWx0yPjLZVsSFN0Qjf"], ["Avalie nosso atendimento", "https://docs.google.com/forms/d/e/1FAIpQLSeBRhwX2yhlzS54eztshd_yOiFbSgCvWQq9sbcU6mMAa7B62A/viewform"]] },
      { t: "Monitores", pessoas: ["Lorena Bezerra de Almeida", "Robert Vieira de Araujo", "Amanda Florentino de Araujo", "Kaic Porfírio Almeida", "Enrique Barbosa Oliveira", "Theo Marques Rodrigues Teófilo"] }
    ],
    fotos: 7
  },
  {
    id: "mostra-ic", nome: "Mostra IC", simbolo: "IC", tipo: "Extensão",
    resumo: "Mostra de Iniciação Científica do IME, com seminários de graduandos.",
    blocos: [
      { t: "Apresentação", p: "A Mostra de Iniciação Científica do Instituto de Matemática e Estatística reúne seminários apresentados por graduandos da Universidade Federal de Uberlândia e outras instituições de ensino superior locais. Estes alunos, sob orientação de professores das áreas de exatas, compartilham suas pesquisas, expondo resultados e curiosidades. Além de participarem como ouvintes, eles são incentivados a realizar apresentações orais, uma forma de introduzi-los ao meio científico, desenvolvendo habilidades de comunicação e postura diante do público, contribuindo assim para a qualidade da formação acadêmica dos participantes." },
      { t: "Edição atual — XV Mostra IC", links: [["Site", "https://eventos.ufu.br/ime/xvmostraic/2026/02"], ["Normas de submissão", "https://eventos.ufu.br/ime/xvmostraic/2026/02"], ["Anais", "https://eventos.ufu.br/ime/xvmostraic/2026/02"]] },
      { t: "Edições anteriores", edicoes: [
        ["XIV Mostra IC", [["Anais", "https://drive.google.com/file/d/1TNwxEgMXfa-i4Ro04VCkku0hPgFy98G5/view"], ["Site", "https://eventos.ufu.br/xiiimostraic"]]],
        ["XIII Mostra IC", [["Anais", "https://drive.google.com/file/d/1l09M0UQ3mVdXyBXxGrqDzzveIm2YCqLu/view"], ["Site", "https://eventos.ufu.br/xiiimostraic"]]],
        ["XII Mostra IC", [["Anais", "https://drive.google.com/file/d/19hzr6R9S_GV3J-I8xhcG8Luo3B5U81lb/view"], ["Site", "https://eventos.ufu.br/xiimostraic"]]],
        ["XI Mostra IC", [["Anais", "https://drive.google.com/file/d/1wfrscxDNtsMKuDGRmEymBqgKbZ6yxwqS/view"], ["Site", "https://eventos.ufu.br/ximostraic"]]],
        ["X Mostra IC", [["Anais", "https://drive.google.com/file/d/1wqG1OjGv6MUFkIBhj2oDJ0AIMzOw3g47/view"], ["Site", "https://eventos.ufu.br/xmostraic"]]],
        ["IX Mostra IC", [["Anais", "https://sites.google.com/view/anais-da-semat-e-semest/home/edi%C3%A7%C3%A3o-2020"], ["Site", "https://eventos.ufu.br/sematsemest2020"]]],
        ["VIII Mostra IC", [["Anais", "https://drive.google.com/file/d/17whB8KTLH9PV5slu_AZY_88s_GnVpdt8/view"]]],
        ["VII Mostra IC", [["Anais", "https://drive.google.com/file/d/17z1xwQiC23RyjKBwNqoeMORwSUErl4be/view"]]],
        ["VI Mostra IC", [["Anais", "https://drive.google.com/file/d/1wz2z4_BfW0ZWuCjxdHGYjkP1mdjp4GG1/view"]]],
        ["V Mostra IC", [["Anais", "https://drive.google.com/file/d/1wzlQ0rPzWL4_0M9TRVvIeJTAakwxT0mm/view"]]],
        ["IV Mostra IC", [["Anais", "https://drive.google.com/file/d/11MkmaWqyYQxJICfl5irhzGBQHZMHg1Ff/view"]]],
        ["III Mostra IC", [["Anais", "https://drive.google.com/file/d/11MYiY0u1jIFBHobBuHwFUo2qgXKFeQRk/view"]]],
        ["II Mostra IC", [["Anais", "https://drive.google.com/file/d/11PAFk-XsdB8RisUsLIrmSwfcgIG8nOR6/view"]]],
        ["I Mostra IC", []]
      ] }
    ],
    fotos: 0
  },
  {
    id: "natal-matemagico", nome: "Natal Matemágico", simbolo: "🎁", tipo: "Extensão",
    resumo: "Campanha de adoção de cartinhas de Natal dos Correios.",
    blocos: [
      { t: "Apresentação", p: "O Natal Matemágico é uma ação solidária que tem como objetivo aproximar pessoas dispostas a realizar o sonho de crianças durante o Natal. Para isso, selecionamos cartinhas enviadas por crianças no site oficial dos Correios e as disponibilizamos para quem desejar participar da campanha. Qualquer pessoa que desejar pode adotar uma cartinha. Após a entrega do presente, ficamos responsáveis por levá-los aos Correios, que realizam a entrega final às crianças." },
      { p: "Com essa atividade, queremos transformar gestos simples em momentos de magia e carinho, mostrando que a matemática pode ir muito além da sala de aula e ajudar a somar solidariedade e alegria neste fim de ano." },
      { t: "Como participar?", lista: [
        "Entre no grupo de WhatsApp (link a ser disponibilizado em dezembro). É por lá que serão compartilhadas todas as orientações e o acesso às cartinhas.",
        "Acesse o link do Google Drive (disponível em dezembro) e escolha qual(is) cartinha(s) vai adotar. Coloque seu nome nela para indicar que já foi adotada. Se preferir, adote junto com alguém!",
        "Entregue o presente já embrulhado e identificado com o número da carta (etiqueta, fita crepe etc.). É por esse número que os Correios identificam para qual criança o presente deve ser enviado."
      ] },
      { t: "Ponto de entrega", p: "Secretaria do IME – bloco 1F, Campus Santa Mônica" }
    ],
    fotos: 2, legendaFotos: "Última edição (2025)"
  }
];
const atividadePorId = id => ATIVIDADES.find(a => a.id === id);
