const containerEl = document.querySelector(".container");

const careers = ["Youtuber", "Web Developer", "Freelancer", "Instructor"];

let careersIdx = 0;
let charIndex = 0;

updateText();

function updateText(){
    charIndex++;
    containerEl.innerHTML = `<h1>I am ${careers[careersIdx][0] === 'I' ? "an" : "a"} ${careers[careersIdx].slice(0, charIndex)}</h1>`;

    if(charIndex >= careers[careersIdx].length){
        careersIdx++;
        charIndex = 0;
    }

    if(careersIdx === careers.length){
        careersIdx = 0;
    }

    setTimeout(updateText, 300);
}
