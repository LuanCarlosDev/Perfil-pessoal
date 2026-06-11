var tela = document.getElementById("display")
var btns = document.getElementsByTagName("button");
var aux = ""

//btns[10].style.backgroundImage = "linear-gradient(gray, red)";

function pressed(v){
    aux = aux + v
    tela.innerHTML = aux
}

function clearAll(){
aux = "";
tela.innerHTML = "";
}

function calculate(){
    try{
    aux = eval(tela.innerHTML);
tela.innerHTML = aux;
}
catch(erro){
tela.innerHTML = "Erro";
}
}

function backspace(){
    aux = aux.toString().slice(0, -1); 
    tela.innerHTML = aux;
}

document.addEventListener("keydown", function(event){
    if(event.key == "0"){
       return pressed(event.key);
    }
     if(event.key == "1"){
       return pressed(event.key);
    }
     if(event.key == "2"){
       return pressed(event.key);
    }
     if(event.key == "3"){
       return pressed(event.key);
    }
     if(event.key == "4"){
       return pressed(event.key);
    }
     if(event.key == "5"){
       return pressed(event.key);
    }
     if(event.key == "6"){
       return pressed(event.key)
    }
     if(event.key == "7"){
       return pressed(event.key);
    }
     if(event.key == "8"){
       return pressed(event.key);
    }
     if(event.key == "9"){
       return pressed(event.key);
    }
    if (event.key === "+" || event.key === "-" || event.key === "*" || event.key === "/") {
        pressed(event.key);
    }
    if (event.key === "Enter") {
        calculate();
    }
    if (event.key === "Backspace") {
        backspace();
    }
    if (event.key === "Escape") {
        clearAll();
    }
})