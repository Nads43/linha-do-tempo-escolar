/*
  CONTEÚDO DO SITE
  Para trocar uma foto: coloque o arquivo em assets/img/ com exatamente o nome indicado em "file".
  Enquanto a foto não existe, aparece a caixa com a instrução "hint".
*/

const YEARS = [
  {
    label: "Pré-escola",
    school: "Escola Municipal Paulo Rogério Guimarães Esmanhoto",
    text: "Foi meu primeiro contato com a escola, a duas quadras de casa. Ali conheci meu primeiro amigo, Célio Júnior. Anos depois descobri que o irmão dele é amigo do meu irmão mais velho, e que as nossas mães também são amigas.",
    photos: [
      { file: "pre-1.jpg", hint: "Foto a colocar: assets/img/pre-1.jpg. Pré-escola, com o Célio Júnior ou a turma.", legend: "Pré-escola: o primeiro contato com a escola e o primeiro amigo, Célio Júnior." },
      { file: "pre-2.jpg", hint: "Foto a colocar: assets/img/pre-2.jpg. Um momento da pré-escola, de preferência no parquinho.", legend: "Pré-escola: os primeiros dias de brincadeira no parquinho." }
    ]
  },
  {
    label: "1º ano",
    school: "Escola Municipal Paulo Rogério Guimarães Esmanhoto",
    text: "Estudava à tarde. Quando a professora não conseguia explicar, ou eu não entendia, ela batia a régua na mesa, o que eu chamava de pau de número. Depois passei para o período da manhã e conheci a professora de Educação Física Michaela Camargo, a professora que mais me marcou e com quem mantenho contato até hoje. Também fiz amigos no parquinho que levo até hoje: João Otávio, Célio Júnior e Gabriel de Azevedo. Gostava de queimada e de corrida, e era competitivo nas corridas.",
    photos: [
      { file: "1ano-1.jpg", hint: "Foto a colocar: assets/img/1ano-1.jpg. Aula de Educação Física ou queimada com a professora Michaela.", legend: "1º ano: nas aulas de Educação Física com a professora Michaela Camargo." },
      { file: "1ano-2.jpg", hint: "Foto a colocar: assets/img/1ano-2.jpg. Amigos no parquinho: João Otávio, Célio Júnior ou Gabriel.", legend: "1º ano: os amigos do parquinho, que ainda são amigos até hoje." }
    ]
  },
  {
    label: "2º ano",
    school: "Escola Municipal Paulo Rogério Guimarães Esmanhoto",
    text: "Não foi muito diferente do 1º ano. Lembro pouco desse período, mas ele foi importante para seguir em frente.",
    photos: [
      { file: "2ano-1.jpg", hint: "Foto a colocar: assets/img/2ano-1.jpg. Uma foto da turma ou da escola nesse ano.", legend: "2º ano: a rotina da escola e da turma." },
      { file: "2ano-2.jpg", hint: "Foto a colocar: assets/img/2ano-2.jpg. Outro momento do 2º ano.", legend: "2º ano: um momento com os colegas." }
    ]
  },
  {
    label: "3º ano",
    school: "Escola Municipal Paulo Rogério Guimarães Esmanhoto",
    text: "A professora Michaela começou as artes circenses: ginástica rítmica, malabares, mágica, equilíbrio, resistência e flexibilidade. Eu gostava muito das aulas dela, da forma como ensinava e das conversas que tínhamos. Foi nesse ano que descobri que gostava de circo.",
    photos: [
      { file: "3ano-1.jpg", hint: "Foto a colocar: assets/img/3ano-1.jpg. Prática de circo ou malabares com a professora Michaela.", legend: "3º ano: as primeiras práticas de artes circenses com a professora Michaela." },
      { file: "3ano-2.jpg", hint: "Foto a colocar: assets/img/3ano-2.jpg. Equilíbrio, ginástica ou malabares.", legend: "3º ano: treinos de equilíbrio, ginástica e malabares." }
    ]
  },
  {
    label: "4º ano",
    school: "Escola Municipal Paulo Rogério Guimarães Esmanhoto",
    text: "Montamos uma apresentação circense, e eu fazia o papel de mágico. Foi ali que comecei a aprender mágica, aos 8 anos. Levei esse hobby para a vida: até hoje pratico mágica porque gosto de divertir as pessoas e me sinto bem fazendo isso.",
    photos: [
      { file: "4ano-1.jpg", hint: "Foto a colocar: assets/img/4ano-1.jpg. Apresentação circense, com você como mágico.", legend: "4º ano: a apresentação circense em que eu era o mágico." },
      { file: "4ano-2.jpg", hint: "Foto a colocar: assets/img/4ano-2.jpg. Ensaio ou bastidores da apresentação.", legend: "4º ano: os ensaios e os bastidores do circo." }
    ]
  },
  {
    label: "5º ano",
    school: "Escola Municipal Paulo Rogério Guimarães Esmanhoto",
    text: "Fizemos um acampamento de dois dias na sede da UFPR, com trilha, almoço no local, esquibunda, bexiga e caça ao tesouro. Dormimos em uma quadra fechada no batalhão e apresentamos o circo. Foi lá que aprendi malabares com 3 bolinhas, aos 9 anos, uma habilidade que levo até hoje.",
    photos: [
      { file: "5ano-1.jpg", hint: "Foto a colocar: assets/img/5ano-1.jpg. Trilha ou chegada à sede da UFPR.", legend: "5º ano: a trilha e a chegada ao acampamento na UFPR." },
      { file: "5ano-2.jpg", hint: "Foto a colocar: assets/img/5ano-2.jpg. Caça ao tesouro, esquibunda ou a apresentação do circo.", legend: "5º ano: as brincadeiras do acampamento e a apresentação do circo." }
    ]
  },
  {
    label: "6º ano",
    school: "Escola Municipal Paulo Rogério Guimarães Esmanhoto",
    text: "Começou em 2020, e pouco depois de iniciarmos as aulas a pandemia chegou e as aulas foram para casa. Não acompanhei as aulas online e não estudei durante o ano. Na sala fiz amizade com o Leonardo, e também estavam Mariana, Júlia, Luiz, Alifer, Kokimoto e Polly (Eduarda).",
    photos: [
      { file: "6ano-1.jpg", hint: "Foto a colocar: assets/img/6ano-1.jpg. Foto da turma ou do Leonardo, de preferência antes da pandemia.", legend: "6º ano (2020): o início das aulas, pouco antes da pandemia, com o Leonardo." },
      { file: "6ano-2.jpg", hint: "Foto a colocar: assets/img/6ano-2.jpg. Foto de algum momento da turma.", legend: "6º ano (2020): um momento com a turma." }
    ]
  },
  {
    label: "7º ano",
    school: "Escola Municipal Paulo Rogério Guimarães Esmanhoto",
    text: "Voltei a estudar pelas aulas no Meet. Vendi chiclete para os colegas e ganhei bastante dinheiro, até que, no último dia de aula, a pedagoga levou os chicletes que sobraram. Os professores Marcelo (História) e Marcos Pimentel me ensinaram muito. Nesse ano me declarei para a Mariana, levei um não, e seguimos como amigos. Mantenho contato com o João Paulo.",
    photos: [
      { file: "7ano-1.jpg", hint: "Foto a colocar: assets/img/7ano-1.jpg. Foto do trio ou da turma.", legend: "7º ano (2021): a turma e o trio de amigos." },
      { file: "7ano-2.jpg", hint: "Foto a colocar: assets/img/7ano-2.jpg. Foto de algum momento da sala.", legend: "7º ano (2021): um momento com os colegas." }
    ]
  },
  {
    label: "8º ano",
    school: "Escola Municipal Paulo Rogério Guimarães Esmanhoto",
    text: "O ano começou com máscara obrigatória, e as regras foram ficando mais leves. Tive os professores Gustavo Pitts, Maria Laura (Robótica e Ciências) e o Professor Carlos (Inglês), que também deu aula de inglês para meus irmãos mais velhos. A Mariana foi para outra turma, e fiquei com Leonardo, João Paulo e João Vitor. Foi um ano tranquilo.",
    photos: [
      { file: "8ano-1.jpg", hint: "Foto a colocar: assets/img/8ano-1.jpg. Foto da turma ou dos amigos.", legend: "8º ano (2022): os amigos da turma, com máscara e com as regras mais leves." },
      { file: "8ano-2.jpg", hint: "Foto a colocar: assets/img/8ano-2.jpg. Outro momento do 8º ano.", legend: "8º ano (2022): um momento tranquilo da escola." }
    ]
  },
  {
    label: "9º ano",
    school: "Escola Municipal Paulo Rogério Guimarães Esmanhoto",
    text: "Entrei em uma turma nova, sem conhecer ninguém. Conheci Saulo, Davi Caetano, Giovanni Alves, Guilherme Portela e Gustavo, e comecei a fazer mais amigos. Fiz dois passeios com a professora Simone: ao Museu do Expedicionário e ao Museu do Holocausto. Namorei a Mariana de novembro a fevereiro. O trabalho de 10 pontos do professor Giba, da disciplina de Geografia, exigiu muito e me fez virar a noite. Vinícius segue como colega de sala até hoje. Foi o ano em que passei a enxergar o mundo com mais abertura.",
    photos: [
      { file: "9ano-1.jpg", hint: "Foto a colocar: assets/img/9ano-1.jpg. Foto da turma nova ou dos amigos Saulo, Davi, Giovanni.", legend: "9º ano (2023): a turma nova e os amigos que fiz nela." },
      { file: "9ano-2.jpg", hint: "Foto a colocar: assets/img/9ano-2.jpg. Foto de um dos passeios (Museu do Expedicionário ou do Holocausto).", legend: "9º ano (2023): um dos passeios com a professora Simone." }
    ]
  },
  {
    label: "1º ano do Ensino Médio",
    school: "Colégio Morelli",
    text: "Terminei com a Mariana no começo do ano e ganhei uma amizade nova, com a Isadora, que mantenho até hoje. A professora de Química Simone Incote me fez descobrir que eu gosto muito de Química. No meio do ano entrei na Robótica, e na competição TJR ficamos em 2º lugar no Nacional, no Paraná, e em 1º lugar no estadual, em São Paulo. Com isso, a equipe se classificou para o Mundial, mas a viagem não aconteceu porque o governo não liberou a verba. No novo ensino médio, com 6 aulas, precisei escolher entre exatas e humanas no fim do ano. Amigos desse ano: Tessari, Murilo, Maria, Júlia Faotti e Saulo, que hoje é meu melhor amigo.",
    photos: [
      { file: "1em-1.jpg", hint: "Foto a colocar: assets/img/1em-1.jpg. Foto da equipe de Robótica ou da competição TJR.", legend: "1º ano do Ensino Médio: a equipe de Robótica na competição TJR." },
      { file: "1em-2.jpg", hint: "Foto a colocar: assets/img/1em-2.jpg. Foto da sala, da Química ou dos amigos Saulo e Isadora.", legend: "1º ano do Ensino Médio: a turma e os amigos desse ano." }
    ]
  },
  {
    label: "2º ano do Ensino Médio",
    school: "Colégio Morelli",
    text: "Comecei na turma 2º D, no prédio da gaiola, com quase os mesmos amigos do ano anterior e alguns novos. Gustavo Pitts voltou a dar aula para mim, e o professor Buiu começou a me dar aula nesse ano; é um professor que levo no coração até hoje. Fiquei mais responsável e competente na Robótica, com mais desafios pela frente. Conheci a Claude, colega de sala.",
    photos: [
      { file: "2em-1.jpg", hint: "Foto a colocar: assets/img/2em-1.jpg. Foto da turma 2º D ou do prédio da gaiola.", legend: "2º ano do Ensino Médio: a turma 2º D e o prédio da gaiola." },
      { file: "2em-2.jpg", hint: "Foto a colocar: assets/img/2em-2.jpg. Foto com a Claude ou com os amigos da turma.", legend: "2º ano do Ensino Médio: com a Claude e os colegas da turma." }
    ]
  },
  {
    label: "3º ano do Ensino Médio",
    school: "Colégio Morelli",
    text: "O ano começou na turma 3º E, no prédio novíssimo, com o professor Buiu. Tive novos professores: Simone Rodrigues (Português), Daniel Siqueira (Física 2 e Astronomia), Ciele (com trabalhos divertidos), Simone (Química) e Robson (Projeto de Vida). Para mim, o último ano é o mais especial: ele traz experiências novas, amadurecimento, mais responsabilidades e a convivência em ambientes diferentes, além de aprender a viver sob pressão.",
    photos: [
      { file: "3em-1.jpg", hint: "Foto a colocar: assets/img/3em-1.jpg. Foto da turma 3º E ou do prédio novíssimo.", legend: "3º ano do Ensino Médio: a turma 3º E, no prédio novíssimo." },
      { file: "3em-2.jpg", hint: "Foto a colocar: assets/img/3em-2.jpg. Foto de um trabalho divertido ou de um momento com os professores.", legend: "3º ano do Ensino Médio: um trabalho divertido com a professora Ciele." }
    ]
  }
];

const SPECIAL = [
  {
    title: "O pau de número",
    when: "1º ano",
    text: "A professora batia a régua na mesa quando eu não conseguia explicar ou entender a matéria. Eu chamava a régua de pau de número, e ela me deixava sem conseguir pensar nem responder.",
    photos: [
      { file: "regua-1.jpg", hint: "Foto a colocar: assets/img/regua-1.jpg. Sala ou carteira da época (pode ser uma foto de ilustração).", legend: "A sala do 1º ano, no período da tarde." },
      { file: "regua-2.jpg", hint: "Foto a colocar: assets/img/regua-2.jpg. Mesa ou régua, ou uma foto da escola.", legend: "A escola municipal, onde tudo aconteceu." }
    ]
  },
  {
    title: "A primeira apresentação como mágico",
    when: "4º ano",
    text: "Foi na apresentação circense que fiz pela primeira vez o papel de mágico. Eu tinha aprendido mágica aos 8 anos, e esse momento marcou o começo de um hobby que pratico até hoje.",
    photos: [
      { file: "magico-1.jpg", hint: "Foto a colocar: assets/img/magico-1.jpg. Você como mágico, na apresentação do circo.", legend: "A primeira apresentação como mágico, no 4º ano." },
      { file: "magico-2.jpg", hint: "Foto a colocar: assets/img/magico-2.jpg. Bastidores ou truques da apresentação.", legend: "Os bastidores e os truques daquela apresentação." }
    ]
  },
  {
    title: "A festa junina",
    when: "2º ano do Ensino Médio",
    text: "No meio do ano teve a festa junina do colégio. Dancei quadrilha com o 3º ano, e foi nessa festa que comecei a competir no ping-pong.",
    photos: [
      { file: "festa-1.jpg", hint: "Foto a colocar: assets/img/festa-1.jpg. Quadrilha ou a festa junina do colégio.", legend: "A festa junina, com a quadrilha do 3º ano." },
      { file: "festa-2.jpg", hint: "Foto a colocar: assets/img/festa-2.jpg. Um momento da festa com os amigos.", legend: "Os amigos durante a festa junina." }
    ]
  },
  {
    title: "O ping-pong",
    when: "2º ano do Ensino Médio",
    text: "Foi na festa junina que comecei a competir no ping-pong. Foi um desafio novo, e um dos momentos que mais me marcaram naquele ano.",
    photos: [
      { file: "pingpong-1.jpg", hint: "Foto a colocar: assets/img/pingpong-1.jpg. Mesa de ping-pong ou partida.", legend: "A primeira partida de ping-pong em competição." },
      { file: "pingpong-2.jpg", hint: "Foto a colocar: assets/img/pingpong-2.jpg. Você com a raquete ou com a equipe.", legend: "Treinos e momentos de ping-pong no colégio." }
    ]
  },
  {
    title: "O namoro com a Clara",
    when: "Julho, 2º ano do Ensino Médio",
    text: "No final do ano, lá por julho, conheci a Clara, que acabou se tornando minha namorada. Foi um momento especial que marcou o fim daquele ano.",
    photos: [
      { file: "clara-1.jpg", hint: "Foto a colocar: assets/img/clara-1.jpg. Foto com a Clara.", legend: "Com a Clara, no 2º ano do Ensino Médio." },
      { file: "clara-2.jpg", hint: "Foto a colocar: assets/img/clara-2.jpg. Outro momento com a Clara.", legend: "Um dos nossos momentos juntos naquele ano." }
    ]
  }
];

/* ---------- Montagem do site ---------- */

function makeFigure(p) {
  const fig = document.createElement("figure");

  const frame = document.createElement("div");
  frame.className = "frame";

  const ph = document.createElement("div");
  ph.className = "ph";
  ph.textContent = p.hint;

  const img = document.createElement("img");
  img.src = "assets/img/" + p.file;
  img.alt = p.legend;
  img.loading = "lazy";
  img.onerror = () => { img.style.display = "none"; };

  frame.append(ph, img);

  const cap = document.createElement("figcaption");
  cap.textContent = p.legend;

  fig.append(frame, cap);
  return fig;
}

function renderTimeline() {
  const root = document.getElementById("timeline");
  YEARS.forEach(y => {
    const art = document.createElement("article");
    art.className = "year reveal";

    const head = document.createElement("div");
    head.className = "year-head";
    head.innerHTML = '<span class="year-num"></span><span class="year-school"></span>';
    head.querySelector(".year-num").textContent = y.label;
    head.querySelector(".year-school").textContent = y.school;

    const p = document.createElement("p");
    p.textContent = y.text;

    const gallery = document.createElement("div");
    gallery.className = "gallery";
    y.photos.forEach(ph => gallery.appendChild(makeFigure(ph)));

    art.append(head, p, gallery);
    root.appendChild(art);
  });
}

function renderSpecials() {
  const root = document.getElementById("specials");
  SPECIAL.forEach(s => {
    const card = document.createElement("article");
    card.className = "card reveal";

    const when = document.createElement("div");
    when.className = "when";
    when.textContent = s.when;

    const h = document.createElement("h3");
    h.textContent = s.title;

    const p = document.createElement("p");
    p.textContent = s.text;

    const gallery = document.createElement("div");
    gallery.className = "gallery";
    s.photos.forEach(ph => gallery.appendChild(makeFigure(ph)));

    card.append(when, h, p, gallery);
    root.appendChild(card);
  });
}

/* ---------- Comportamento ---------- */

renderTimeline();
renderSpecials();

// Revelação suave dos blocos conforme a página desce
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("show");
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach(el => io.observe(el));

// Barra de progresso no topo
const bar = document.getElementById("progress");
window.addEventListener("scroll", () => {
  const doc = document.documentElement;
  const max = doc.scrollHeight - doc.clientHeight;
  bar.style.width = (max > 0 ? (doc.scrollTop / max) * 100 : 0) + "%";
}, { passive: true });
