quizSection = document.getElementById("quiz");

let questions = [];
let length = quizSection.getElementsByClassName("question").length;
for (let i = 0; i < length; i++){
    questions.push(quizSection.getElementsByClassName("question")[i].textContent);
}

console.log(questions);

for (let i = 0; i < length; i++){
    let questionArray = questions[i].split("~");
    if (questionArray[0] == "MCQ"){
        MCQ(questionArray.slice(1));
    } else if (questionArray[0] == "TF"){
        TF(questionArray.slice(1));
    } else if (questionArray[0] == "FIB"){
        FIB(questionArray.slice(1));
    }
}

function MCQ(arr){
    document.getElementById("questionText").textContent = arr[0];
    
}