var JogarBtn = document.getElementById("JogarBtn"); 
var escolhainput = document.getElementById("escolha"); 
var numerousuario = document.getElementById("numerousuario")
var resultado = document.getElementById("resultado")

JogarBtn.addEventListener("click", function(){
{
var escolhausuario = escolhainput.value;
var numeroselecionado = numerousuario.value;
}
var escolhabot ="";
if (escolhausuario == "Par")
    escolhabot = "impar";
else 
    escolhabot ="Par";

var oculto = Math.floor(Math.random()*10)+1;
console.log(oculto);

var soma = numerousuario + oculto;

var resultadosoma ="";
if (soma % 2 === 0){
resultadosoma = "Par";
}else{
resultadosoma = "impar";
}

var vencedor="";
if (resultadosoma === escolhausuario){
    vencedor = "Parabéns você ganhou"
}
else {
    vencedor = "Vencedor o bot!"
}

resultado.innerHTML = `
        <p>Você escolheu: <strong>${escolhausuario.toUpperCase()}</strong></p>
        <p>Você jogou o número: <strong>${numeroselecionado}</strong></p>
        <p>A máquina (que é ${escolhabot.toUpperCase()}) jogou: <strong>${oculto}</strong></p>
        <p>Resultado (${resultadosoma.toUpperCase()})</p>
        <h3>${vencedor}</h3>
    `;
}
);

