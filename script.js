let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-btn");
let newbtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true; // player O

const winPatterns=[
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];

  const resetGame= ()=>{
  turnO=true;
  enableboxes();
  msgContainer.classList.add("hide");
};

boxes.forEach((box) => {
    box.addEventListener("click",() =>{
        console.log("box was clicked");
        if(turnO){
            box.innerText="O";
            turnO=false;
        }else{
            box.innerText="X"
            turnO=true;

        }
        box.disabled=true;

        checkWinner();
    });
});

const disableboxes= () =>{
    for(let box of boxes){
        box.disabled=true;
    }
};

const enableboxes= () =>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
};

const showWinner= (winner) =>{
    msg.innerText=`Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableboxes();
}

const showTie = () => {
    msg.innerText = "It's a Tie!";
    msgContainer.classList.remove("hide");
    disableboxes();
};


const checkWinner = () => {
    let winnerFound = false;

    for (let pattern of winPatterns) {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if (pos1Val !== "" && pos2Val !== "" && pos3Val !== "") {
            if (pos1Val === pos2Val && pos2Val === pos3Val) {
                showWinner(pos1Val);
                winnerFound = true;
                return; // Stop checking once a winner is found
            }
        }
    }

    // Check for tie only if no winner is found
    let isTie = true;
    boxes.forEach((box) => {
        if (box.innerText === "") {
            isTie = false; // At least one box is empty
        }
    });

    if (!winnerFound && isTie) {
        showTie(); // Call function to show tie message
    }
};


newbtn.addEventListener("click", resetGame);
resetbtn.addEventListener("click", resetGame);
