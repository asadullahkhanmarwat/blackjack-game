// let firstCard = getRandomCard()
// let secondCard = getRandomCard()
// let cards = [firstCard, secondCard]
// let sum = firstCard + secondCard
// let isAlive = true
// these are changed, because we don't want the value generated before the game starts

let player = {
    name: "Haider",
    coins: 150
}
let hasBlackJack = false
let cards = []
let sum = 0
let isAlive = false
let message = ""
let messageEl = document.getElementById("message-el");
//we can use querySelector instead of getElementById, query is Question, Selector same as CSS but in (use #id,.class,tag)
let sumEl = document.getElementById("sum-el")
let cardsEl = document.getElementById("cards-el")
let playerEl = document.getElementById("player-el")
playerEl.textContent = player.name + ": " + player.coins + " coins"

function getRandomNumber() {
    // b/w 1 - 13
    let randomNumber = Math.floor(Math.random() * 13) + 1

    //J,K,Q
    if (randomNumber > 10) {
        return 10
    }
    //A
    else if (randomNumber === 1) {
        return 11
    }
    //2-10
    else {
        return randomNumber
    }

}

function startGame() {
    if (isAlive === false || hasBlackJack === true) {

        isAlive = true
        hasBlackJack = false
        let firstCard = getRandomNumber()
        let secondCard = getRandomNumber()
        cards = [firstCard, secondCard]
        sum = firstCard + secondCard

        renderGame();
    }
}

function renderGame() {
    //render out 1st and 2nd card
    cardsEl.textContent = "Cards: "

    for (let i = 0; i < cards.length; i++) {
        cardsEl.textContent += cards[i] + " ";
    }

    //render out ALL the cards we have
    sumEl.textContent = "Sum: " + sum

    if (sum <= 20) {
        message = "Do you want to draw a new card?"
        isAlive = true
    }
    else if (sum === 21) {
        message = "Wooho! You've got a BlackJack!"
        hasBlackJack = true

    }
    else {
        message = "Game Over! Start new game."
        isAlive = false
    }
    messageEl.textContent = message
}

function newCard() {

    if (isAlive === true && hasBlackJack === false) {

        let card = getRandomNumber()
        sum += card;
        cards.push(card)

        renderGame()

    } else {
        message = "Click Start Game to Play Again"
        messageEl.textContent = message
    }
}

