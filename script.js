let cells = document.querySelectorAll(".cell")
let playerturn = document.querySelector("#status")
let resetbtn = document.querySelector("#reset")

let currentplayer = "X"
let board = ["", "", "", "", "", "", "", "", ""];
let gameactive = true

const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6]           // diagonals
];

function handleclick(e) {
    let index = e.target.dataset.index;
    if (board[index] !== "" || !gameactive) return;
    
    // move
    board[index] = currentplayer
    e.target.textContent = currentplayer;

if (checkwinner()) {
    playerturn.textContent = `🎉 Player ${currentplayer} Wins!`;
    gameactive = false
}
else if (board.every(cell => cell !== "")) {
    playerturn.textContent = `It's a Draw!`
    gameactive = false
}
else {
    currentplayer = currentplayer === "X" ? "O" : "X";
        playerturn.textContent = `Player ${currentplayer}'s turn`;
}
}
function checkwinner() {
    return winPatterns.some( pattern => {
        return pattern.every(index => board[index] === currentplayer)
    })
}

 function resetgame() {
    currentplayer = `X`
    board = ["", "", "", "", "", "", "", "", ""];
    gameactive = true;
    playerturn.textContent = `Player X's turn`
    cells.forEach(cell => cell.textContent = "");
 }   

 cells.forEach(cell => cell.addEventListener("click",handleclick))
 resetbtn.addEventListener("click", resetgame)