let array = [
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0]
];

let buttons = document.querySelectorAll("button");
let currentPlayer = "x";

//to fill the matrix and the button on the screen
let handleClick = (evt) => {

    let button = evt.target;

    // prevent overwrite
    if (button.innerText !== "") return;

    // fill UI
    button.innerText = currentPlayer;

    let boxid = evt.target.id;

    if (boxid == "1") array[0][0] = currentPlayer;
    if (boxid == "2") array[0][1] = currentPlayer;
    if (boxid == "3") array[0][2] = currentPlayer;
    if (boxid == "4") array[1][0] = currentPlayer;
    if (boxid == "5") array[1][1] = currentPlayer;
    if (boxid == "6") array[1][2] = currentPlayer;
    if (boxid == "7") array[2][0] = currentPlayer;
    if (boxid == "8") array[2][1] = currentPlayer;
    if (boxid == "9") array[2][2] = currentPlayer;

    checkWinner();

    // switch player properly
    if (currentPlayer === "x") {
        currentPlayer = "o";
    } else {
        currentPlayer = "x";
    }
};

buttons.forEach((btn) =>{
    btn.addEventListener("click", handleClick);
});


// winner check (your same logic)
function checkWinner(){

    if(array[0][0] === 'x' && array[0][1] === 'x' && array[0][2] === 'x'){
        alert("player 1 wins");
    }
    else if(array[1][0] === 'x' && array[1][1] === 'x' && array[1][2] === 'x'){
        alert("player 1 wins");
    }
    else if(array[2][0] === 'x' && array[2][1] === 'x' && array[2][2] === 'x'){
        alert("player 1 wins");
    }
    else if(array[0][0] === 'x' && array[1][0] === 'x' && array[2][0] === 'x'){
        alert("player 1 wins");
    }
    else if(array[0][1] === 'x' && array[1][1] === 'x' && array[2][1] === 'x'){
        alert("player 1 wins");
    }
    else if(array[0][2] === 'x' && array[1][2] === 'x' && array[2][2] === 'x'){
        alert("player 1 wins");
    }
    else if(array[0][0] === 'x' && array[1][1] === 'x' && array[2][2] === 'x'){
        alert("player 1 wins");
    }
    else if(array[0][2] === 'x' && array[1][1] === 'x' && array[2][0] === 'x'){
        alert("player 1 wins");
    }

    if(array[0][0] === 'o' && array[0][1] === 'o' && array[0][2] === 'o'){
        alert("player 2 wins");
    }
    else if(array[1][0] === 'o' && array[1][1] === 'o' && array[1][2] === 'o'){
        alert("player 2 wins");
    }
    else if(array[2][0] === 'o' && array[2][1] === 'o' && array[2][2] === 'o'){
        alert("player 2 wins");
    }
    else if(array[0][0] === 'o' && array[1][0] === 'o' && array[2][0] === 'o'){
        alert("player 2 wins");
    }
    else if(array[0][1] === 'o' && array[1][1] === 'o' && array[2][1] === 'o'){
        alert("player 2 wins");
    }
    else if(array[0][2] === 'o' && array[1][2] === 'o' && array[2][2] === 'o'){
        alert("player 2 wins");
    }
    else if(array[0][0] === 'o' && array[1][1] === 'o' && array[2][2] === 'o'){
        alert("player 2 wins");
    }
    else if(array[0][2] === 'o' && array[1][1] === 'o' && array[2][0] === 'o'){
        alert("player 2 wins");
    }
}