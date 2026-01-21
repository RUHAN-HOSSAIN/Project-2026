const buttonsEl = document.querySelectorAll("button");
const inputFieldEl = document.getElementById("result");


for(let i=0; i<buttonsEl.length; ++i){
    buttonsEl[i].addEventListener("click", () => {
        // console.log(buttonsEl[i].innerText);     // or,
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
    const text = inputFieldEl.value;
    inputFieldEl.value = text.substring(0, text.length-1);
}

function calculateResult(){
    inputFieldEl.value = eval(inputFieldEl.value);
}

function appendValue(buttonValue){
    inputFieldEl.value += buttonValue;
}