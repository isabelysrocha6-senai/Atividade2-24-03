const prompt = require("prompt-sync")();
//  const pessoa = {
//     nome: "Isa",
//     idade: 16,
//     exibir: function(){
//         console.log("Nome: " + this.nome + ". Idade: " + this.idade);
//     }
// }
// pessoa.exibir();

// const carro = {
//     marca: "Honda",
//     modelo: "Civic",
//     ano: 2005,
//     exibir: function(){
//         console.log("Carro: " + this.modelo + " - " + this.ano);
//     }
// }
// carro.exibir();

// const produto = {
//     nome: "banana",
//     preco: 50,
//     exibir: function(){
//         console.log("O valor do produto " + this.nome + " é " + this.preco);
//     }
// }
// produto.preco = 80;
// produto.exibir();

// const aluno = {
//     nome: "Isa",
// }
// aluno.nota = 7;

// console.log("Nome: " + aluno.nome + ". Nota: " + aluno.nota)

// const pessoa = {
//     nome: "Isabely",
//     idade: 16,
//     cargo: "Desenvolvedora"
// }
// pessoa.nome = "Beatriz";
// const campo = "cargo";
// console.log(pessoa[campo]);

// const pessoa = {
//     falar: function(){
//         console.log("Olá");
//     }
// }
// pessoa.falar();

// const pessoa = {
//     nome: "João",
//     falar: function(){
//         console.log("Meu nome é " + this.nome);
//     }
// }
// pessoa.falar();

// const aluno = {
//     nome: "Isa",
//     notas: [8, 10, 3]
// }
// for(let i = 0; i < aluno.notas.length; i++)
// {
//     console.log(aluno.notas[i]);
// }

// const aluno = {
//     nome: "Isa",
//     idade: 17,
//     nota: 9
// };

// for (let prop in aluno) {
//     console.log(prop + ": " + aluno[prop]);
// }

// let soma = 0;
// let resultMedia = 0;
// const aluno = {
//     nome: "isa",
//     notas: [5, 10, 8],
//     media: function(){
//         let soma = 0;
//         for(let i = 0; i < this.notas.length; i++){
//             soma += this.notas[i];
//         }
//         return soma / this.notas.length;
//     }
// }
// resultMedia = aluno.media();
// console.log("A média das notas é " + resultMedia);

// const alunos = [
//     { nome: "Ana", nota: 8 },
//     { nome: "Bruno", nota: 6 },
//     { nome: "Carla", nota: 9 },
//     { nome: "Diego", nota: 5 },
//     { nome: "Eva", nota: 7 }
// ];

// for (let i = 0; i < alunos.length; i++) {
//     if (alunos[i].nota >= 7) {
//         console.log(alunos[i].nome + " foi aprovado(a) com nota " + alunos[i].nota);
//     }
// }

// let opcao = 0;
// const contaBancaria = {
//   saldo: 100,
//   pedir: function () {
//     opcao = Number(
//       prompt("Digite o que deseja: 1-Depositar 2-Sacar 3-Verificar saldo: ")
//     );
//   },
//   depositar: function () {
//     let deposito = Number(prompt("Digite quanto quer depositar: "));
//     this.saldo += deposito;
//   },
//   sacar: function () {
//     let saque = Number(prompt("Digite quanto quer sacar: "));
//     this.saldo -= saque;
//   },
//   ver: function () {
//     console.log("Seu saldo atual é de: " + this.saldo);
//   },
// };
// contaBancaria.pedir();

// switch (opcao) {
//   case 1:
//     contaBancaria.depositar();
//     break;
//   case 2:
//     contaBancaria.sacar();
//     break;
//   case 3:
//     contaBancaria.ver();
//     break;
//   default:
//     console.log("Opção inválida.");
// }

// const usuario = {
//   nome: "Isa",
//   logado: true,
//   usuarioLogin: "Isabely",
//   login: function () {
//     let usu = prompt("Digite seu usuário: ");
//     if (usu == "Isabely") 
//     {
//       this.logado = true;
//     } 
//     else 
//     {
//       this.logado = false;
//     }
//   },
//   logout: function () {
//     this.logado = false;
//   },
//   exibir: function () {
//     console.log(this.logado);
//   },
// };
// usuario.login();
// usuario.exibir();
// usuario.logout();
// usuario.exibir();

// const pessoa = {
//     nome: "Isa",
//     endereco: {
//         cidade: "Caxias do Sul",
//         estado: "RS"
//     }
// };

// console.log(pessoa.endereco.cidade);

// const produtos = [
//     { nome: "Chapinha", preco: 2500 },
//     { nome: "Base", preco: 80 },
//     { nome: "Fixador", preco: 150 },
//     { nome: "Secador", preco: 900 },
//     { nome: "Gloss", preco: 30 }
// ];

// const produtosCaros = produtos.filter(produto => produto.preco > 100);

// console.log(produtosCaros);

// const sistema = {
//     usuarios: ["Isabely"],
//     adicionar: function(){
//         let mais = prompt("Digite o nome do outro usuário: ");
//         if(! this.usuarios.includes(mais))
//         {
//             this.usuarios.push(mais);
//         }
//         else
//         {
//             console.log("O usuário já foi inserido!");
//         }
//     },
//     listar: function(){
//         console.log(this.usuarios);
//     }
// }
// sistema.adicionar();
// sistema.listar();

// const carrinnho = {
//     produtos: [],
//     add: function(){
//         let novoProduto = prompt("Digite o que deseja pôr no carrinho: ");
//         this.produtos.push(novoProduto);
//     },
//     remover: function(){
//         let produto = prompt("Digite o que deseja tirar do carrinho: ");
//         let indice = this.produtos.indexOf(produto);
//         if(indice !== -1){
//             this.produtos.splice(indice, 1);
//             console.log(produto + " removido do carrinho.");
//         } else {
//             console.log("Produto não encontrado no carrinho.");
//         }
//     },
//     listar: function(){
//         console.log("Produtos no carrinho:", this.produtos);
//     }
// };
// carrinnho.add();
// carrinnho.remover()
// carrinnho.listar();

// const sistemaNotas = {
//     alunos: [],
//     cadastrarAluno: function() {
//         let nome = prompt("Digite o nome do aluno: ");
//         let notas = [];
//         for (let i = 1; i <= 3; i++) {
//             let nota = Number(prompt(`Digite a nota ${i} de ${nome}: `));
//             notas.push(nota);
//         }
//         this.alunos.push({ nome: nome, notas: notas });
//     },
//     calcularMedia: function(notas) {
//         let soma = 0;
//         for (let i = 0; i < notas.length; i++) {
//             soma += notas[i];
//         }
//         return soma / notas.length;
//     },
//     mostrarAprovados: function() {
//         console.log("Alunos aprovados:");
//         for (let i = 0; i < this.alunos.length; i++) {
//             let media = this.calcularMedia(this.alunos[i].notas);
//             if (media >= 7) {
//                 console.log(`${this.alunos[i].nome} - Média: ${media.toFixed(2)}`);
//             }
//         }
//     }
// };

// sistemaNotas.cadastrarAluno();
// sistemaNotas.cadastrarAluno();
// sistemaNotas.mostrarAprovados();

const banco = {
    contas: [],
    criarConta: function(nome, saldoInicial = 0) {
        this.contas.push({ nome: nome, saldo: saldoInicial });
    },
    encontrarConta: function(nome) {
        return this.contas.find(conta => conta.nome === nome);
    },
    depositar: function(nome, valor) {
        let conta = this.encontrarConta(nome);
        if (conta) {
            conta.saldo += valor;
            console.log(`Depósito de R$${valor} realizado para ${nome}. Saldo atual: R$${conta.saldo}`);
        } else {
            console.log("Conta não encontrada.");
        }
    },
    sacar: function(nome, valor) {
        let conta = this.encontrarConta(nome);
        if (conta) {
            if (conta.saldo >= valor) {
                conta.saldo -= valor;
                console.log(`Saque de R$${valor} realizado para ${nome}. Saldo atual: R$${conta.saldo}`);
            } else {
                console.log("Saldo insuficiente.");
            }
        } else {
            console.log("Conta não encontrada.");
        }
    },
    transferir: function() {
        let origem = prompt("Nome da conta de origem: ");
        let destino = prompt("Nome da conta de destino: ");
        let valor = Number(prompt("Valor a transferir: "));
        let contaOrigem = this.encontrarConta(origem);
        let contaDestino = this.encontrarConta(destino);
        if (!contaOrigem || !contaDestino) {
            console.log("Conta de origem ou destino não encontrada.");
            return;
        }
        if (contaOrigem.saldo >= valor) {
            contaOrigem.saldo -= valor;
            contaDestino.saldo += valor;
            console.log(`Transferência de R$${valor} de ${origem} para ${destino} realizada com sucesso.`);
        } else {
            console.log("Saldo insuficiente para transferência.");
        }
    },
    listarContas: function() {
        console.log("Contas do banco:");
        for (let conta of this.contas) {
            console.log(`Nome: ${conta.nome} | Saldo: R$${conta.saldo}`);
        }
    }
};

banco.criarConta("Ana", 500);
banco.criarConta("Bruno", 300);

banco.listarContas();
banco.transferir();
banco.listarContas();