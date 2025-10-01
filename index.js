let nomeHeroi = "Solomon";
let xp = 8003;
let nivelAtual = "Iniciante";


if (xp >= 500 && xp <=1000){
    nivelAtual = "Ferro";
}
else if (xp >= 1001 && xp <= 2000){
    nivelAtual = "Bronze";
}
else if (xp >=2001 && xp <= 5000){
    nivelAtual = "Prata";
}
else if (xp >=5001 && xp <= 7000){
    nivelAtual = "Gold";
}
else if (xp >=7001 && xp <= 8000){
    nivelAtual = "Platina";
}
else if (xp >= 8001 && xp <= 9000){
    nivelAtual = "Ascendente";
}
else if (xp >= 9001 && xp <= 10000){
    nivelAtual = "Imortal";
}
else if ( xp >= 10001){
    nivelAtual = "Radiante";
}
else{
    console.log("Você precisa ir ranked para aumentar o seu nível de XP! ");
}
console.log("O Heroi de nome " + nomeHeroi + " está com XP: " + xp + " e no rank: " + nivelAtual + "!!");
