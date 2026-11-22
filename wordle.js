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

        for(let i = 0; i < 5; i++){
            if (answer.split(answer[i]).length > 2){
                console.log("To avoid duplicate letter conflicts the word is: ");
                loadWords("common5letterWords", "word");
                console.log("Yes, I'm that lazy, but hey it works, doesn't it?!");
                break;
            }
        }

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
    for (let i = 0; i < keyboardkeys[r].length; i++){
        x = document.createElement("button");
        x.classList.add(stringRows[r]);
        x.setAttribute("id", keyboardkeys[r][i]);
        rows[r].appendChild(x);
        x.innerHTML = keyboardkeys[r][i];
        x.addEventListener("click", () => clickType());
    }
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
function delay(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }

// SHOUTOUT: https://www.geeksforgeeks.org/javascript/javascript-program-to-print-all-duplicate-characters-in-a-string/
// function printDupsUsingFilter(str) {
//     let chars = str.split('');
//     let duplicates = chars.filter((char, index, arr) => arr.indexOf(char) !== arr.lastIndexOf(char));
//     let uniqueDups = new Set(duplicates);
//     uniqueDups.forEach(char => {
//         const count = str.split(char).length - 1;
//         console.log(`${char}, count = ${count}`);
//     });
//     return uniqueDups;
// }

async function enter(){
    enteredword = word;
    if (validWords.has(enteredword)){
        for (let i = 1; i <= 5; i++){
            x = document.getElementById(attempts+1 + "_" + i)
            // word="dried";
            // dups = printDupsUsingFilter(word);
            if (answer.includes(x.value)){
                if (x.value == answer[i-1]){
                    x.classList.add("revealINPLACE");
                    document.getElementById(x.value).classList.add("revealINPLACE");
                    document.getElementById(x.value).classList.remove("revealNOTINPLACE");
                    document.getElementById(x.value).classList.remove("revealNOTTHERE");
                } else{
                    x.classList.add("revealNOTINPLACE");
                    document.getElementById(x.value).classList.add("revealNOTINPLACE");
                    document.getElementById(x.value).classList.remove("revealNOTTHERE");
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
    let done = [];
    for (let i = 1; i < 6; i++){
        r = Math.floor(Math.random() * 5) + 1;
        console.log("R " + r);
        let iterations = 0;
        while (document.getElementById(attempts+1 + "_" + r).value == " "){
            console.log("R is invalid here: " + r);
            r = Math.floor(Math.random() * 5) + 1;
            console.log("new R " + r);
            if (iterations == 20){
                break;
            }
            iterations++;
        }
        done.push(r);
        document.getElementById((attempts+1) + "_" + (r)).style.filter = "blur(20px)";
        await delay(Math.floor(Math.random() * 150));
        console.log("Removed: " + r);
        document.getElementById(attempts+1 + "_" + r).value = " ";
        document.querySelector(":root").style.setProperty("--randomrotation", Math.floor(Math.random() * 30) - 15);
    } if (r.length != 6){
        for (let i = 1; i < 6; i++){
            document.getElementById((attempts+1) + "_" + (i)).style.filter = "blur(20px)";
            console.log("Removed: " + i);
            document.getElementById(attempts+1 + "_" + i).value = " ";
            document.querySelector(":root").style.setProperty("--randomrotation", Math.floor(Math.random() * 30) - 15);
        }
    }
    clear();
    
    await delay(750);
    for (let i = 1; i < 6; i++){
        document.getElementById((attempts+1) + "_" + (i)).style.filter = "blur(0)";
        document.getElementById((attempts+1) + "_" + (i)).classList.remove("INVALID");
        document.getElementById((attempts+1) + "_" + (i)).value = "";
    }
}

word = "";
enteredword="";

window.addEventListener('keydown', (event) => {
    var keyValue = event.key;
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