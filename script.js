function rollDice(){
    const numOfDice = document.getElementById("numOfDice").value;
    const result = document.getElementById("result");
    const diceimages = document.getElementById("image");
    const values = [];
    const images = [];

    for(let i=0; i<numOfDice; i++){
        const value = (Math.floor(Math.random()*6))+1;
        values.push(value);
        images.push(`<img src="diceImages/dice${value}.png" alt="Dice${value}">`);
    }
    result.textContent= `dice : ${values.join(', ')}`;
    diceimages.innerHTML = images.join(' ');
}