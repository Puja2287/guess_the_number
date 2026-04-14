let myInputEl = document.getElementById("myInput");
let guessBtnEl = document.getElementById("guessBtn");
let resultEl=document.getElementById("result");
let resetBtnEl = document.getElementById("resetBtn");

let randomNumber = Math.ceil(Math.random() * 100);
console.log(randomNumber);

let counter = 0;

guessNumber=()=>{
    let userInput = parseInt(myInputEl.value);
    counter++;

    if(counter <= 5){
            if(userInput >= 1 && userInput <= 100){
       
            if(userInput > randomNumber){
                resultEl.textContent = " It's Too High...!";
                resultEl.style.color="red";
            }
            else if(userInput < randomNumber){
                resultEl.textContent = " It's Too Low...!";
                resultEl.style.color="red";
            }
            else{
                resultEl.textContent = "Hurrey..!! You guessed it correct..";
                resultEl.style.color = "green";
                resetBtnEl.style.display = "inline";
                guessBtnEl.style.display = "none";
            }

            }
            else{
                    resultEl.textContent="Please enter the valid number..!";
                    resultEl.style.color="red";
            }

    }
    else{
            resultEl.textContent = "Game Over..!!";
            resultEl.style.color = "red";
            resetBtnEl.style.display = "inline";
            guessBtnEl.style.display = "none";
              randomNumber = Math.ceil(Math.random() * 100);
     console.log(randomNumber);
     counter = 0;
    }
    myInputEl.value="";
}

resetNumber = () =>{
     resultEl.textContent = "";
     guessBtnEl.style.display = "inline";
     resetBtnEl.style.display = "none";
     randomNumber = Math.ceil(Math.random() * 100);
     console.log(randomNumber);

}

