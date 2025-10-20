let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newBtn = document.querySelector("#newbtn");
let msgConatiner = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let turnMsg = document.querySelector("#turnMsg");
let count = 0;

let turnO = true; // First player is always 'O',

const winningPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
]
const resetGame = () => {
    turnO = true;
    enableBoxes();
    msgConatiner.classList.add("hide");
    document.body.classList.remove("no-scroll");
    count = 0;
    turnMsg.innerText = "Turn: O";
    turnMsg.style.color = "#C71585";
    
}
const disableBoxes = () => {
    for(let box of boxes) {
        box.disabled = true;
    }
}
const enableBoxes = () => {
    for(let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
}
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("box was clicked");
        if(turnO) {
            box.innerText = "O";
            box.style.color = "#C71585";
            turnO = false;
            turnMsg.innerText = "Turn: X"; // shows next player's turn
            turnMsg.style.color = "#4169E1";
            
        } else {
            box.innerText = "X";
            box.style.color = "#4169E1";
            turnO = true;
            turnMsg.innerText = "Turn: O"; // shows next player's turn
            turnMsg.style.color = "#C71585";
        }
        box.disabled = true;
        count += 1;
        checkWinner();
        if(count === 9 && !msgConatiner.classList.contains("show-winner")) {
            draw();
        }
    })
})

const draw = () => {
    msg.innerText = "Oops! It's a draw\n😅";
    msgConatiner.classList.remove("hide");
    disableBoxes();
    document.body.classList.add("no-scroll");
}
const checkWinner = () => {
    for(let pattern of winningPatterns) {
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;
        if(pos1 != "" && pos2 != "" && pos3 != ""){
            if(pos1 === pos2 && pos2 === pos3) {
                console.log("winner");
                showWinner(pos1);
            }
        }
    }
}
const showWinner = (winner) => {
    msg.innerText = `Congratulations! Winner is ${winner}\n🥳`;
    msgConatiner.classList.remove("hide");
    disableBoxes();
    document.body.classList.add("no-scroll");
}
newBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);