alert('bem vindo ao jogo do numero secreto, tente adivinhar o numero');
let dificuldadenumero = prompt ('escolha qualquer numero para definir a dificuldade');
let numeroSecreto = parseInt(Math.random()*dificuldadenumero+1);
console.log=(numeroSecreto);
let chute;
let tentativas = 1;

while(chute != numeroSecreto){
   
    chute = prompt(`adivinhe o numero de 0 a ${dificuldadenumero}`);

    if(chute == numeroSecreto){
        alert(`para bens era ${numeroSecreto} levo ${tentativas} pra acerta`);
    }else{
        alert('burro');
        if(chute > numeroSecreto){
            alert(`e menor que ${chute}`);
        }else{
            alert(`e maior que ${chute}`);
        }
        tentativas++;
    }
}



