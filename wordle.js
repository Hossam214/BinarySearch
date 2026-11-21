// AI told me how to fetch the file and all that. Not all of it AI, but main structure of the fetch function is.
let validWords = new Set();
let answer = "";
let found = false;

async function loadWords(url, req) {
    const response = await fetch("./" + url + ".txt");
    if (!response.ok) throw new Error("Could not load the word list");

    const text = await response.text();
    validWords = new Set(
        text.split(/\s+/)
            .map(word => word.trim())
            .filter(word => /^[a-z]{5}$/.test(word))
    );

    const words = [...validWords];
    if (req=="word"){
        answer = words[Math.floor(Math.random() * words.length)];
        console.log(answer);
        return words[Math.floor(Math.random() * words.length)];
    } else{
        console.log()
        return words;
    }
}
// AI ends here

answer = loadWords("common5letterWords", "word");
loadWords("5letterWords", "");


keyboardkeys = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];

firstRow = document.getElementById("firstRow");
secondRow = document.getElementById("secondRow");
thirdRow = document.getElementById("thirdRow");

rows = [firstRow, secondRow, thirdRow];
stringRows = ["firstRow", "secondRow", "thirdRow"];


for (let r = 0; r < 3; r++) {
    // if (r == 2){
    //     x = document.createElement("button");
    //     x.classList.add(stringRows[r]);
    //     x.setAttribute("id", "del");
    //     rows[r].appendChild(x);
    //     x.innerHTML = "Delete";
    //     x.addEventListener("click", () => clickType());
    // }
    for (let i = 0; i < keyboardkeys[r].length; i++){
        x = document.createElement("button");
        x.classList.add(stringRows[r]);
        x.setAttribute("id", keyboardkeys[r][i]);
        rows[r].appendChild(x);
        x.innerHTML = keyboardkeys[r][i];
        x.addEventListener("click", () => clickType());
    }
    // if (r == 2){
    //     x = document.createElement("button");
    //     x.classList.add(stringRows[r]);
    //     x.setAttribute("id", "enter");
    //     rows[r].appendChild(x);
    //     x.innerHTML = "Enter";
    //     x.addEventListener("click", () => clickType());
    // }
}
document.getElementById("del").addEventListener("click", () => clickType());

function clickType(){
    type(event.target.id);
    // console.log(event.target.id);
    console.log(`Clicked on ${event.target.id}`);
}

function type(character){
    l = word.length+1;
    w = attempts+1;

    if (!found){
        if(character == "del"){
            deleter();
        } else if (character.length == 1){
            word += character;
            document.getElementById(w + "_" + l).value = character;
        }

        if (word.length == 5){
            enter();
        }
        
        console.log(word);
    }
}

// Shoutout: https://dev.to/zxce3/implementing-delaysleep-in-javascript-with-promises-and-asyncawait-264
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function enter(){
    enteredword = word;
    if (validWords.has(enteredword)){
        for (let i = 1; i <= 5; i++){
            x = document.getElementById(attempts+1 + "_" + i)
            // setTimeout(function() {
            //     if (answer.includes(x.value)){
            //         if (x.value == answer[i-1]){
            //             x.classList.add("revealINPLACE");
            //         } else{
            //             x.classList.add("revealNOTINPLACE");
            //         }
            //     } else{
            //         x.classList.add("revealNOTTHERE");
            //     }
            // }, 100);
            if (answer.includes(x.value)){
                if (x.value == answer[i-1]){
                    x.classList.add("revealINPLACE");
                    document.getElementById(x.value).classList.add("revealINPLACE");
                } else{
                    x.classList.add("revealNOTINPLACE");
                    document.getElementById(x.value).classList.add("revealNOTINPLACE");
                }
            } else{
                x.classList.add("revealNOTTHERE");
                document.getElementById(x.value).classList.add("revealNOTTHERE");
            }
            await delay(75);
        }
        console.log("Found");
        clear();
        attempts++;


        if (enteredword == answer){
            congrats();
        }
    } else{
        wrong();
    }

    if (attempts == 6){
        if (!found){
            found=true;
            trombone();
        }
    }
    
}

function deleter() {
    l = word.length;
    w = attempts+1;

    if (word.length != 0) {
        word = word.slice(0, -1);
        document.getElementById(w + "_" + l).value = " ";
    }
    console.log(word);
}

function clear(){
    word = "";
}

function congrats(){
    alert("WELL DONE");
    found = true;
}

function trombone(){
    alert("YOU SUCK");
}

async function wrong(){
    console.log("Wrong Answer");
    for (let i = 1; i < 6; i++){
        document.getElementById((attempts+1) + "_" + (i)).classList.add("INVALID");
        await delay(Math.floor(Math.random() * 150));
        document.getElementById(attempts+1 + "_" + i).value = "";
    }
    clear();
    
    await delay(500);
    for (let i = 1; i < 6; i++){
        document.getElementById((attempts+1) + "_" + (i)).classList.remove("INVALID");
    }
}

word = "";
enteredword="";

window.addEventListener('keydown', (event) => {
    var keyValue = event.key;
    // var codeValue = event.code;
    if (keyValue.toLowerCase() !== keyValue.toUpperCase()){ // Great idea from: https://shramko.dev/snippets/check-if-character-is-a-letter-in-javascript
        if (keyValue == "Backspace" || keyValue == "Delete"){
            deleter();
        } else{
            type(keyValue);
        }
    }
}, false);


// -- END OF KEYBOARD --

for (let i = 0; i < 6; i++){
    x = document.getElementById("attempt" + (i+1));
    for (let j = 0; j < 5; j++){
        l = document.createElement("input");
        l.disabled = true;
        x.appendChild(l);
        l.setAttribute("id", ((i+1) + "_" + (j+1)));
    }
}

// -- END OF INPUTS --

// -- ANIMATIONS --

attempts = 0;
