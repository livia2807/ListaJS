//Exercício exemplo
function alteraTexto(){
    const titulo = document.getElementById("titulo");

    titulo.textContent = "Alterei o titulo";

}
//Exercício 1
function Username(){
    const nome = document.getElementById("NomeUser").value;
    const enviar = document.getElementById("FinalName");
   
    enviar.textContent = "Seja Bem-vindo " + nome;
}
//Exercício 2
function Calculo(){
    const valor1 = document.getElementById("Valor1").value;
    const valor2 = document.getElementById("Valor2").value;
    const enviar = document.getElementById("Resultado");
    let soma= "Soma: " + (valor1 + valor2);
    let subtracao = "Subtração: " + (valor1 - valor2);
    let mult = "Mult: " + (valor1 * valor2);
    let div ="Div: " + (valor1/valor2);

    enviar.textContent = soma +"    "+ subtracao +"    "+ mult +"    "+ div;
}
//Exercício 3
function converterTemp(){
    const temp = document.getElementById("temp").value;
    const result = document.getElementById("resultado");
    let Fahrenheit = (temp * 9/5) + 32;

result.textContent = Fahrenheit;
}

//Desafio
function reset(){
    const cont = document.getElementById("cont");
    cont.textContent = 0;
}

function decrementar(){
    const cont = document.getElementById("cont");
    cont.textContent = parseInt(cont.textContent) - 1;
}

function incrementar(){
    const cont = document.getElementById("cont");
    cont.textContent = parseInt(cont.textContent) + 1;
}


//Exercicio 5
function media(){
const nota1 = document.getElementById("nota1").value;
const nota2 = document.getElementById("nota2").value;
const nota3 = document.getElementById("nota3").value;
const mandar = document.getElementById("final");
let media = (parseInt(nota1) + parseInt(nota2) + parseInt(nota3))/3;

mandar.textContent = media;
}


//Exercicio 6
function converter() {
    let reais = Number(document.getElementById("reais").value);
    let cotacao = Number(document.getElementById("cotacao").value);

    let dolares = reais / cotacao;

    document.getElementById("cot").innerText = "Valor em Dólar: " + dolares.toFixed(2);
}


//Exercicio 7
function CalcularArea(){
    const altura = document.getElementById("altura").value;
    const base = document.getElementById("base").value;
    let area = base * altura;
    const result = document.getElementById("result");

    result.textContent = area;
}

//Exercicio 8
function ano(){
    let anoatual = Number(document.getElementById("anoatual").value);
    let anonasc = Number(document.getElementById("anonasc").value);

    let idade = anoatual - anonasc;

    document.getElementById("RT").innerText = "A sua idade é: " + idade.toFixed(2);
}

