function checkAnswers(){
let questions=[
    {question: "What is the capital of the USA?", answer: "Washington, D.C."},
    {question: "What is 2 + 2?", answer: "4"},
    {question: "What color is the sky?", answer: "Blue"}
]

let userAnswers = [
    document.getElementById("q1").value,
    document.getElementById("q2").value,
    document.getElementById("q3").value
];

let output="<ol>";
for (let i=0; i<questions.length; i++)
    {
    let result="";
    if(questions[i].answer.toLowerCase()===userAnswers[i].toLowerCase()){
        result="Correct";
    } else {
        result="Incorrect.";
    }
    output+="<li>" +questions[i].question+" <br> Your answer: "+userAnswers[i]+" <br> Result: "+result+"</li><br>";
    console.log("Question:", questions[i].question);
}
output+="</ol>";
document.getElementById("quizOutput").innerHTML=output;
}