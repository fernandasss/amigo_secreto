let amigos = [];


function asignarTexto(id,texto){
    let idHTML = document.getElementById(id);
    idHTML.innerHTML = texto;
    return;
}

function agregarAmigo(){
    let nombreAmigo = (document.getElementById("amigo").value);

    if (amigos.includes(nombreAmigo)){
        alert("Ese nombre ya lo pusiste, intenta con otro.");
    }else if (nombreAmigo == ""){
            alert("Favor ingresa un nombre válido.")
        }else{
        amigos.push(nombreAmigo);
    }
    console.log(amigos);
    document.getElementById("amigo").value = ""; //limpia la caja cada vez que se agrega un nombre
    mostrarLista();
    return;
}

function mostrarLista(){
    let lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";
    for (let i = 0; i < amigos.length; i++) {
        let amigo = amigos[i]; 
        let li = document.createElement("li"); //li dentro del bucle, se crea uno por cada amigo.
        li.textContent = amigo;
        lista.appendChild(li); // pone el elemento HTML dentro de la lista.
    }
    return;
}

function sortearAmigo(){
    if (amigos == ""){
        alert("Debes agregar al menos dos nombres.")
    }else{
    let indiceLista = Math.floor(Math.random()*amigos.length);
    asignarTexto("resultado", `Tu amigo secreto es ${amigos[indiceLista]}.`);
    }
    console.log (amigos[indiceLista]);
    return;
}
