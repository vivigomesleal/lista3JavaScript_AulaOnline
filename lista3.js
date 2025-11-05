// EX 1 
  function aplicarCores(cores) {
    const itens = document.querySelectorAll("li");

    cores.map((cor, indice) => {
      if (itens[indice]) {
        itens[indice].style.backgroundColor = cor;
      }
    });
  }

  const listaDeCores = ["pink", "blue", "yellow", "gray"];
  aplicarCores(listaDeCores);

// EX 2
 function unfold(seed, f) {
    let result = f(seed);
    if (result === null) return [];
    let [valor, proximo] = result;
    return [valor].concat(unfold(proximo, f));
  }

  let numeros = unfold(1, (n) => {
    if (n > 1024) return null;
    return [n, n * 2];
  });

  let ul = document.getElementById("lista");
  numeros.map((num) => {
    let li = document.createElement("li");
    li.textContent = num;
    ul.appendChild(li);
   });

// EX 3
  function unfold(seed, f) {
      let result = f(seed);
      if (result === null) return [];
      let [valor, proximo] = result;
      return [valor].concat(unfold(proximo, f));
    }

    let num = unfold(1, n => (n > 50 ? null : [n, n + 1]));
    let pares = num.filter(n => n % 2 === 0);
    let uls = document.getElementById("pares-lista");

    pares.forEach(num => {
      let li = document.createElement("li");
      li.textContent = num;
      uls.appendChild(li);
    });

// EX 4
    let divs = document.querySelectorAll("div");
    let textos = "";
    for (let i = 0; i < divs.length; i++) {
      textos = textos + divs[i].textContent + " ";
    }

    let palavras = textos.split(" ");
    let resultado = palavras.reduce(function(acumulador, palavra) {
      return acumulador + " " + palavra;
    });

    document.getElementById("resultado").textContent = resultado;

// EX 5
    let alunos = [
      { nome: "Basilisco", nota: 10 },
      { nome: "Dobby", nota: 9 },
      { nome: "Severo Snape", nota: 5 },
    ]

    let aprovados = alunos.filter(function(aluno) {
      return aluno.nota >= 7;
    });

    let lista = document.getElementById("lista-aprovados");

    aprovados.map(function(aluno) {
      let item = document.createElement("li"); 
      item.textContent = aluno.nome + " Sua nota é: " + aluno.nota;
      lista.appendChild(item); 
    });

// EX 6
    let produtos = [
      { nome: "Blush", preco: 89, quantidade: 10 },
      { nome: "Corretivo", preco: 120, quantidade: 3 },
      { nome: "Gloss", preco: 20, quantidade: 7 },
      { nome: "Mascara de cilios", preco: 40, quantidade: 6 },
      { nome: "Pó compacto", preco: 40, quantidade: 2 }
    ];

    let produtosFiltrados = produtos.filter(function(produto) {
      return produto.quantidade > 5;
    });

    let valorTotal = produtosFiltrados.reduce(function(total, produto) {
      return total + (produto.preco * produto.quantidade);
    }, 0);

    let paragrafo = document.getElementById("valor-total");
    paragrafo.textContent = "Valor total do estoque: R$ " + valorTotal;