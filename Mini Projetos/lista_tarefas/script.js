var btn = document.getElementById("addTaskBtn"); 
var input = document.getElementById("taskInput"); 
var lista = document.getElementById("taskList");

var tarefasSalvas = JSON.parse(localStorage.getItem('minhasTarefas')) || [];

function criarTarefaNaTela(taskText) {
    var li = document.createElement("li");
    li.textContent = taskText; 
    
    var removerbtn = document.createElement("button"); 
    removerbtn.textContent = 'X';
    
    removerbtn.addEventListener('click', function(){ 
        li.remove();
        
        var index = tarefasSalvas.indexOf(taskText);
        if (index > -1) {
            tarefasSalvas.splice(index, 1);
            localStorage.setItem('minhasTarefas', JSON.stringify(tarefasSalvas));
        }
    });
    
    li.appendChild(removerbtn);
    lista.appendChild(li);
}

for (var i = 0; i < tarefasSalvas.length; i++) {
    criarTarefaNaTela(tarefasSalvas[i]);
}

btn.addEventListener("click", function(){ 
    var taskText = input.value; 

    if (taskText != "") {
        criarTarefaNaTela(taskText);
        
        tarefasSalvas.push(taskText);
        localStorage.setItem('minhasTarefas', JSON.stringify(tarefasSalvas));
        
        input.value = "";
    }
    else {
        alert("preencha o campo antes");
    }
    });