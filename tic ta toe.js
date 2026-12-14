let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
//turn kasko ho
let turnO = true;
let count = 0;
//winner ko pattern
const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];
//click garda turn kasko ho show hunxa x or o
boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnO) {
      box.innerText = "O";
      turnO = false;
    } else {
      box.innerText = "X";
      turnO = true;
    }
    box.disabled = true;
    count++;

    let isWinner=checkWinner();

    if (count === 9 && !isWinner) {
      showDraw();
    }
  });
});
//one box click garepaxi click disable garna
const disableBoxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};
//reset or new game ma clickable banauna
const enableBoxes = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};
//game reset garda winner wala dispaly hatauna
const resetGame = () => {
  turnO = true;
  count = 0;
  enableBoxes();
  msgContainer.classList.add("hide");
};
//winner huda k display garne
const showWinner = (winner) => {
  msg.innerText = `Congratulations, Winner is ${winner}`;
  msgContainer.classList.remove("hide");
  disableBoxes();
};
//draw hud k display garne
const showDraw = () => {
  msg.innerText = "Game was a Draw!";
  msgContainer.classList.remove("hide");
  disableBoxes();
};
//winner check garna
const checkWinner = () => {
  for (let pattern of winPatterns) {
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;

    if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
      if (pos1Val === pos2Val && pos2Val === pos3Val) {
        showWinner(pos1Val);
        return true;
      }
    }
  }
  return false;
};
//buttons haru work garauna
newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);