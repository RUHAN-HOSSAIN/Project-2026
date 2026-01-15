const btnEl = document.querySelector(".btn");
const inputEl = document.getElementById("input");
const copyIconEl = document.querySelector(".fa-copy");
const alertContainerEl = document.querySelector(".alert-container");


btnEl.addEventListener("click", () => {
    createPassword();
});

function createPassword(){
    let password = "";
    const lenOfPass = 14;

    for(let i=0; i<lenOfPass; ++i){
        let asciiNum = 33 + Math.floor(Math.random() * 94);

        password += String.fromCharCode(asciiNum);

        // console.log(asciiNum, password);
    }

    inputEl.value = password;
    
    alertContainerEl.innerText = password + "  copied!";
}


copyIconEl.addEventListener("click", () => {
    copyPassword();

    if(inputEl.value){
        alertContainerEl.classList.remove("active");

        setTimeout(() => {
            alertContainerEl.classList.add("active");
        }, 2000);
    }
});

function copyPassword(){
    if(inputEl.value){
        inputEl.select();   // Just select korce atah dekhai!!
        inputEl.setSelectionRange(0, 9999); // for mobile devices!!
    
        navigator.clipboard.writeText(inputEl.value);
    }
}