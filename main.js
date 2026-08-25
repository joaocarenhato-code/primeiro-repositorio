const botoes = document.queryselectorAll("button");

botoes.forEach( function (botao) {
    let curtiu = false;
    botao.addEventlistener("click",botaoclicado);
    function botaoclicado( ) {
        console.log("fui clicado");
        let texto = botao.queryaelector("span");
        ife (curtiu === false) {
             texto.textContent++;
             curtiu = true;
         } else {
             texto.textContent
             curtiu = false;
         }
    }      
})        