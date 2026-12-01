const informacoes = {
  recepcao: {
    titulo: "Recepção",
    descricao: "É o primeiro ambiente que visitantes e clientes encontram ao chegar à empresa. Nesse espaço, as pessoas são recebidas, orientadas e encaminhadas aos setores corretos.",
    objetos: ["Balcão de atendimento", "Sofá", "Cadeira", "Porta"]
  },
  banheiro: {
    titulo: "Banheiro",
    descricao: "Ambiente destinado à higiene e ao uso pessoal dos funcionários e visitantes. Deve ser mantido limpo e organizado.",
    objetos: ["Vaso sanitário", "Pia", "Porta"]
  },
  copa: {
    titulo: "Copa",
    descricao: "Espaço reservado para pequenas refeições, lanches e pausas dos funcionários. Os equipamentos ajudam a armazenar e aquecer alimentos.",
    objetos: ["Geladeira", "Micro-ondas", "Mesa", "Pia", "Porta"]
  },
  escritorio: {
    titulo: "Escritório",
    descricao: "Local onde os funcionários realizam atividades administrativas e tarefas no computador, organizam documentos e desenvolvem o trabalho diário.",
    objetos: ["Computadores", "Impressora", "Armário", "Mesas de trabalho", "Cadeiras"]
  },
  reunioes: {
    titulo: "Sala de reuniões",
    descricao: "Ambiente utilizado para reuniões, apresentações, conversas sobre projetos e planejamento das atividades da equipe.",
    objetos: ["Mesa de reuniões", "Cadeiras", "TV", "Porta"]
  }
};

const botoes = document.querySelectorAll(".comodo");
const titulo = document.getElementById("titulo-comodo");
const descricao = document.getElementById("descricao");
const lista = document.getElementById("objetos");

botoes.forEach((botao) => {
  botao.addEventListener("click", () => {
    const chave = botao.dataset.comodo;
    const comodo = informacoes[chave];

    titulo.textContent = comodo.titulo;
    descricao.textContent = comodo.descricao;
    lista.replaceChildren();

    comodo.objetos.forEach((objeto) => {
      const item = document.createElement("li");
      item.textContent = objeto;
      lista.appendChild(item);
    });

    botoes.forEach((outroBotao) => {
      outroBotao.classList.remove("selecionado");
    });
    botao.classList.add("selecionado");
  });
});
