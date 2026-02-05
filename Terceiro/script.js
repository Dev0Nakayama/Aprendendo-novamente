console.log("JS conectado!");

const retornoInput = document.getElementById('retornoTarefa');
const retronoLista = document.getElementById('retorno');
const listaTarefa = JSON.parse(localStorage.getItem('Tarefas'))|| [];
let editando = false;

function salvaLocal(){
    localStorage.setItem('Tarefas',JSON.stringify(listaTarefa))
}

function Loading(){
    ver();
}
Loading();

//função que salva no array
function salvarTarefa(){
    var tarefaInput = document.getElementById('tarefaEntrada').value;
    var modelo = {text:tarefaInput,check:false}
    if(tarefaInput == ''){
        retornoInput.innerText = 'Tarefa Não concluida';
        retornoInput.style.color = 'red';
    }else{
        retornoInput.innerText = 'Tarefa concluida';
        retornoInput.style.color = 'green';
        listaTarefa.push(modelo);
        salvaLocal();
        ver();
    }
}

//Função que lista todo array
function ver(){
    retronoLista.innerText = '';
    for(var i = listaTarefa.length - 1; i>=0;i--){
        const listaConcat = criarItem(listaTarefa[i],i);
        retronoLista.appendChild(listaConcat);
    }
}

function criarItem(modelo, index){
    const listaElement = document.createElement('li');
    
    const textoElement = document.createElement('span');
    textoElement.textContent = modelo.text;
    
    const boxElement =  document.createElement('input');
    boxElement.type = 'checkbox';
    boxElement.checked = modelo.check;
    
    const editaBotElement = document.createElement('button');
    editaBotElement.innerHTML = 'Editar';
    editaBotElement.dataset.index = index;
    editaBotElement.onclick = () =>editarItem(listaElement,textoElement,editaBotElement,excluirBotElement,index);
    
    const excluirBotElement = document.createElement('button');
    excluirBotElement.innerHTML = 'excluir';
    excluirBotElement.dataset.index = index;
    excluirBotElement.onclick = () => excluirItem(index);
    
    listaElement.append(textoElement,boxElement,editaBotElement,excluirBotElement);
    return listaElement;
}

function editarItem(listaElement,textoElement,editaBotElement,excluirBotElement,index){
    if (editando) {
        retornoInput.innerText = 'Já existe um item em edição';
        retornoInput.style.color = 'red';
        return;
    }else
        editando = true;

        retornoInput.innerText = 'Modo de edição';
        retornoInput.style.color = 'Green';

        //escondo os demais butões
        editaBotElement.style.display = 'none';
        excluirBotElement.style.display = 'none';

        //crio novo elemento
        const editInput = document.createElement('input');
        editInput.value = listaTarefa[index].text;
        editInput.id = 'editText'

        //subistituo o elemento normal
        textoElement.replaceWith(editInput)
    
        const editbutton = document.createElement('button');
        editbutton.textContent = 'Salva';
        editbutton.onclick = function editaSalva(){
            editando = false;
            listaTarefa[index].text = editText.value;
            salvaLocal();
            ver();
        }
        listaElement.appendChild(editbutton);
}

function excluirItem(index){
    if(index >= 0 && index < listaTarefa.length){
        listaTarefa.splice(index,1);
        salvaLocal();
        retornoInput.innerText = 'Tarefa deletada';
        retornoInput.style.color = 'Green';
        ver();
    }else{
        retornoInput.innerText = 'Erro ao Deletar';
        retornoInput.style.color = 'Red';
    }
}
