const totalPaginas = [
    {numero:'Principal',link:'../Principal/Main.html'},
    {numero:1,link:'../Primeiro/Primeiro.html'},
    {numero:2,link:'../Segundo/Segundo.html'},
    {numero:3,link:'../Terceiro/Terceiro.html'},
    {numero:4,link:'../Quarto/Quarto.html'}
    ];

var pe = document.getElementById('Pezinho');

for(i=0;i < totalPaginas.length ;i++){
    var indexPagina = document.createElement('a')
    indexPagina.innerText = totalPaginas[i].numero+' ';
    indexPagina.href = totalPaginas[i].link;
    pe.append(indexPagina);
}