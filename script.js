const cells = document.querySelectorAll(".cell");

const status = document.getElementById("status");

const restart = document.getElementById("restart");

let currentPlayer = "X";
let board = ["", "", "", "", "", "", "", "", ""];
let gameOver = false;
cells.forEach(function(cell, index){

    cell.addEventListener("click", function(){

        if(gameOver){
            return;
        }

        if(cell.textContent !== ""){
            return;
        }

        cell.textContent = currentPlayer;
        board[index] = currentPlayer;

        checkWinner();
        if(!gameOver){
            checkDraw();
        }

        if(gameOver){
            return;
        }

        if(currentPlayer === "X"){
            currentPlayer = "O";
        }
        else{
            currentPlayer = "X";
        }

        status.textContent = "Current Turn: " + currentPlayer;

    });

});

function checkWinner() {

    const winPatterns = [
        [0,1,2],
        [3,4,5],
        [6,7,8],
        [0,3,6],
        [1,4,7],
        [2,5,8],
        [0,4,8],
        [2,4,6]
    ];

    for (let pattern of winPatterns) {

        let a = pattern[0];
        let b = pattern[1];
        let c = pattern[2];

        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[b] === board[c]
        ) {

            status.textContent = board[a] + " Wins! 🎉";
            alert(board[a] + " Wins! 🎉");
            gameOver = true;
            return;
        }

    }

}
restart.addEventListener("click", function () {

    board = ["", "", "", "", "", "", "", "", ""];

    gameOver = false;

    currentPlayer = "X";

    status.textContent = "Current Turn: X";

    cells.forEach(function(cell){

        cell.textContent = "";

    });

});
function checkDraw(){

    if(board.includes("")){
        return;
    }

    status.textContent = "It's a Draw! 🤝";
    gameOver = true;

}