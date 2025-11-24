

for (let exp = 996; exp < 11100; exp++) {
    let name = "Fernando";

    if (exp < 1000) {
        console.log("O herói ainda não possui nível para competir em ranked.")
    } else if (exp === 1000) {
        console.log(`O Herói de nome **${name}** está no nível **${exp}**. Sua classificação é **Ferro**.`); 
    } else if (exp >= 1001 && exp < 2000){
        console.log(`O Herói de nome **${name}** está no nível **${exp}**. Sua classificação é **Bronze**.`);      
    } else if (exp >= 2001 && exp < 5000){
        console.log(`O Herói de nome ${name} está no nível ${exp}. Sua classificação é **Prata**.`);
    } else if (exp >= 5001 && exp < 7000){
        console.log(`O Herói de nome **${name}** está no nível **${exp}**. Sua classificação é **Ouro**.`);      
    } else if (exp >= 7001 && exp < 8000){
        console.log(`O Herói de nome **${name}** está no nível **${exp}**. Sua classificação é **Platina**.`);      
    } else if (exp >= 8001 && exp < 9000){
        console.log(`O Herói de nome **${name}** está no nível **${exp}**. Sua classificação é **Ascendente**.`);      
    } else if (exp >= 9001 && exp < 10000){
        console.log(`O Herói de nome **${name}** está no nível **${exp}**. Sua classificação é **Imortal**.`);      
    } else {
        console.log(`O Herói de nome **${name}** está no nível **${exp}**. Sua classificação é **Radiante**.`);      
    } 
      
}