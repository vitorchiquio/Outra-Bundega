async function carregaJogos() {
   const resposta = await fetch("/jogos");
   const jogos = await resposta.json();
   return jogos;
}

async function montaTabela() {
    let listaJogos = await carregaJogos();

    for(i = 0; i < listaJogos.length; i++) {
        let tr = document.createElement('tr');
        let tdId = document.createElement('td');
        tdId.innerHTML = listaJogos[i].id;
        let tdNome = document.createElement('td');
        tdNome.innerHTML = listaJogos[i].nome;
        let tdGenero = document.createElement('td');
        tdGenero.innerHTML = listaJogos[i].genero;
        let tdAno = document.createElement('td');
        tdAno.innerHTML = listaJogos[i].ano;

        tr.appendChild(tdId);
        tr.appendChild(tdNome);
        tr.appendChild(tdGenero);
        tr.appendChild(tdAno);

        document.getElementById('tabela').appendChild(tr);

        //Cards

        let div = document.createElement('div');
        let spanId = document.createElement('span');
        let spanNome = document.createElement('span');
        let spanGenero = document.createElement('span');
        let spanAno = document.createElement('span');

        spanId.innerHTML = listaJogos[i].id;
        spanNome.innerHTML = listaJogos[i].nome;
        spanGenero.innerHTML = listaJogos[i].genero;
        spanAno.innerHTML = listaJogos[i].ano;

        div.appendChild(spanId);
        div.appendChild(spanNome);
        div.appendChild(spanGenero);
        div.appendChild(spanAno);

        document.getElementById('cards').appendChild(div);

    }
}

montaTabela();

document.getElementById('cards').style.display = 'none';

function mostrarTabela() {
    document.getElementById('tabela').style.display = 'table';
    document.getElementById('cards').style.display = 'none';
}

function mostrarCards() {
    document.getElementById('tabela').style.display = 'none';
    document.getElementById('cards').style.display = 'table';
}