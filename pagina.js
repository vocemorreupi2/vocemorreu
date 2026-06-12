let paginas = document.querySelectorAll(".pagina");

let atual = 0;

function proximaPagina(){

    if(atual < paginas.length - 1){

        paginas[atual].classList.remove("ativa");

        atual++;

        paginas[atual].classList.add("ativa");
    }
}

function paginaAnterior(){

    if(atual > 0){

        paginas[atual].classList.remove("ativa");

        atual--;

        paginas[atual].classList.add("ativa");
    }
}



