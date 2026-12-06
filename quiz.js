quizSection = document.getElementById("quiz");
score = 0;
let questions = [];
let length = quizSection.getElementsByClassName("question").length;
for (let i = 0; i < length; i++){
    questions.push(quizSection.getElementsByClassName("question")[i].textContent);
}

console.log(questions);
submit = document.getElementById("FIBnext");    

function processQuestion(){
    choiceMade = false;
    TFChoiceMade = false;
    if (progress < length - 1){
        progress++;
        console.log(progress);
        let questionArray = questions[progress].split("~");
        if (questionArray[0] == "MCQ"){
            MCQ(questionArray.slice(1));
            document.getElementsByClassName("gridQuiz")[0].style.display = "block";
            submit.style.display = "none";
        } else if (questionArray[0] == "TF"){
            submit.style.display = "none";
            document.getElementsByClassName("gridQuiz")[0].style.display = "block";
            TF(questionArray.slice(1));
        } else if (questionArray[0] == "FIB"){
            submit.style.display = "block";
            document.getElementsByClassName("gridQuiz")[0].style.display = "none";
            FIB(questionArray.slice(1));
        }
    }
    next.style.display = "none";
}

function MCQ(arr){
    document.getElementById("questionText").textContent = arr[0];
    questionDiv = document.getElementsByClassName("gridQuiz")[0];
    questionDiv.innerHTML = `
    <div class="row">
        <button id="buttonChoice1" onclick="choose(1)"><div class="keyGuide">1</div><div id="Choice1">Choice 1</div></button>
        <button id="buttonChoice2" onclick="choose(2)"><div class="keyGuide">2</div><div id="Choice2">Choice 2</div></button>
    </div>
    <div class="row">
        <button id="buttonChoice3" onclick="choose(3)"><div class="keyGuide">3</div><div id="Choice3">Choice 3</div></button>
        <button id="buttonChoice4" onclick="choose(4)"><div class="keyGuide">4</div><div id="Choice4">Choice 4</div></button>
    </div>
    `;
    for (let i = 1; i < 5; i++){
        document.getElementById("Choice" + i).textContent = arr[i];
        document.getElementById("buttonChoice" + i).classList.remove('incorrect');
        document.getElementById("buttonChoice" + i).classList.remove('correct');
    }
}

let stylingchoice = 0;
let choiceMade = false;
function choose(x){
    stylingchoice = x;
    if (x==questions[progress].slice(-1)){
        if (!choiceMade) {score++;}
        document.getElementById("buttonChoice" + x).classList.add('correct');
    } else{
        document.getElementById("buttonChoice" + questions[progress].slice(-1)).classList.add('correct');
        document.getElementById("buttonChoice" + stylingchoice).classList.add('incorrect');
    }
    document.getElementById("buttonChoice" + x).classList.add('correct');
    next.style.display = "block";
    next.focus();
    choiceMade = true;
    console.log("Score: " + score);
    next.style.display = "block";
}

progress = -1;
processQuestion();

function TF(arr){
    document.getElementById("questionText").textContent = arr[0];
    questionDiv = document.getElementsByClassName("gridQuiz")[0];
    questionDiv.innerHTML = `
    <div class="row">
        <button id="buttonChoice1" onclick="TFchoose('T')"><div class="keyGuide">1</div><div id="Choice1">True</div></button>
        <button id="buttonChoice2" onclick="TFchoose('F')"><div class="keyGuide">2</div><div id="Choice2">False</div></button>
    </div>
    `;
    
    for (let i = 1; i < 3; i++){
        document.getElementById("buttonChoice" + i).classList.remove('incorrect');
        document.getElementById("buttonChoice" + i).classList.remove('correct');
    }
}

TFChoiceMade = false;
function TFchoose(x){
    stylingchoice = x;
    x = x == "T" ? 1 : 2;
    console.log(x);
    if (stylingchoice == questions[progress].slice(-1)){
        if (!choiceMade) {score++;}
        document.getElementById("buttonChoice" + x).classList.add('correct');
    } else{
        document.getElementById("buttonChoice" + (x==1 ? 2 : 1)).classList.add('correct');
        document.getElementById("buttonChoice" + x).classList.add('incorrect');
    }
    next.style.display = "block";
}

function FIB(arr){
    document.getElementById("questionText").innerHTML = arr[0].replace("^", "<input type='text' id='fibInput'></input>");
}

FIBChoiceMade = false;
function FIBChoose(){
    console.log("FIBCHO")
}

document.body.addEventListener("keydown", function(event){
    if (event.key == "Enter") {
        if (event.target === next && next.style.display == "block") {
            event.preventDefault();
            processQuestion();
        } else if (buttons.includes(event.target)) {
            event.preventDefault();
        }
        return;
    }

    // if (next.style.display == "none" && !document.getElementById("buttonChoice1").hidden) {
    if (!document.getElementById("buttonChoice1").hidden) {
        if (event.key == "1") {choose(1);}
        else if (event.key == "2") {choose(2);}
        else if (event.key == "3") {choose(3);}
        else if (event.key == "4") {choose(4);}
    }
});