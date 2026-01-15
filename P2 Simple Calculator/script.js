const buttonsEl = document.querySelectorAll("button");
const inputFieldEl = document.getElementById("result");


for(let i=0; i<buttonsEl.length; ++i){
    buttonsEl[i].addEventListener("click", () => {
        // console.log(buttonsEl[i].innerText);
        const buttonValue = buttonsEl[i].textContent;

        if(buttonValue === "C"){
            clearOutput();
        } 
        else if(buttonValue === "del"){
            correctionInput();
        } 
        else if(buttonValue === "="){
            calculateResult();
        } else{
            appendValue(buttonValue);
        }
    });
}


function clearOutput(){
    inputFieldEl.value = "";
}

function correctionInput(){
    const output = inputFieldEl.value;
    inputFieldEl.value = output.substring(0, output.length-1);
}

function calculateResult(){
    inputFieldEl.value = eval(inputFieldEl.value);
}

function appendValue(buttonValue){
    inputFieldEl.value += buttonValue;
}