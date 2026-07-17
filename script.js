let quizData = [
    {
    question: "Which method is used to write content on a web page?",
    options: [
        "document.write()",
        "console.log()",
        "alert()",
        "print()"
    ],
    answer: "document.write()"
},
{
    question: "Which keyword is used to create a constant variable?",
    options: [
        "const",
        "let",
        "var",
        "static"
    ],
    answer: "const"
},
{
    question: "Which function is used to convert a string into an integer?",
    options: [
        "parseInt()",
        "toString()",
        "Number()",
        "parseFloat()"
    ],
    answer: "parseInt()"
},
{
    question: "Which function is used to generate a random number?",
    options: [
        "Math.random()",
        "Math.floor()",
        "Math.round()",
        "random()"
    ],
    answer: "Math.random()"
},
{
    question: "Which array method adds a new element at the end?",
    options: [
        "push()",
        "pop()",
        "shift()",
        "unshift()"
    ],
    answer: "push()"
},
{
    question: "Which array method removes the last element?",
    options: [
        "pop()",
        "push()",
        "shift()",
        "slice()"
    ],
    answer: "pop()"
},
{
    question: "Which event occurs when a button is clicked?",
    options: [
        "onclick",
        "onchange",
        "onmouseover",
        "onload"
    ],
    answer: "onclick"
},
{
    question: "Which method is used to select an element by its ID?",
    options: [
        "document.getElementById()",
        "document.getElementsByClassName()",
        "document.querySelectorAll()",
        "document.createElement()"
    ],
    answer: "document.getElementById()"
},
{
    question: "Which object is used to perform mathematical operations?",
    options: [
        "Math",
        "Number",
        "String",
        "Array"
    ],
    answer: "Math"
},
{
    question: "Which method converts text to uppercase?",
    options: [
        "toUpperCase()",
        "toLowerCase()",
        "trim()",
        "slice()"
    ],
    answer: "toUpperCase()"
}
];

let index = 0;
var id;
var timeupQuestion = [];
var nextQuestion = [];
var score = 0;
var flag = 0;

function getData(index) {

    clearInterval(id);

    document.querySelectorAll('.timer span')[0].innerText = "01";
    document.querySelectorAll('.timer span')[1].innerText = "00";

    if (index == quizData.length - 1) {
        document.querySelector('.next').disabled = true;
        document.querySelector('.next').classList.add('no-cursor');

        document.querySelector('.pre').disabled = false;
        document.querySelector('.pre').classList.remove('no-cursor');
    } else if (index == 0) {
        document.querySelector('.pre').disabled = true;
        document.querySelector('.pre').classList.add('no-cursor');

        document.querySelector('.next').disabled = false;
        document.querySelector('.next').classList.remove('no-cursor');
    } else if (index != 0) {
        document.querySelector('.pre').classList.remove('no-cursor');
        document.querySelector('.pre').disabled = false;
        document.querySelector('.next').disabled = false;
        document.querySelector('.next').classList.remove('no-cursor');
    }

    document.querySelector('.questionList').innerHTML = `
    <article>
            <h2>${quizData[index].question}</h2>
            <main>
                <aside><input type="radio" form="myform" name="qa" value="${quizData[index].options[0]}" id="id1"><label for="id1">${quizData[index].options[0]}</label></aside>
                <aside><input type="radio" form="myform" name="qa" value="${quizData[index].options[1]}" id="id2"><label for="id2">${quizData[index].options[1]}</label></aside>
                <aside><input type="radio" form="myform" name="qa" value="${quizData[index].options[2]}" id="id3"><label for="id3">${quizData[index].options[2]}</label></aside>
                <aside><input type="radio" form="myform" name="qa" value="${quizData[index].options[3]}" id="id4"><label for="id4">${quizData[index].options[3]}</label></aside>
            </main>
    </article>
    `;

    setTimeout(() => {
        document.querySelectorAll('.timer span')[0].innerText = "00";
        document.querySelectorAll('.timer span')[1].innerText = "59";
    }, 1000);

    setTimeout(() => {
        id = setInterval(() => {
            if (document.querySelectorAll('.timer span')[1].innerText == "0") {
                clearInterval(id);
                timeupQuestion.push(index);
                index++;
                flag++;
                if (index < quizData.length) {
                    getData(index);
                } else {

                    document.querySelector('.wrapper').style.display = "none";
                    document.body.classList.add('final');
                    document.querySelector('.result').innerHTML = score;
                }
                return;
            }
            document.querySelectorAll('.timer span')[1].innerText--;
        }, 1000);
    }, 1000);
}

getData(index);

document.querySelector('.next').onclick = function (e) {
    e.preventDefault();
    clearInterval(id);
    nextQuestion.push(index);
    index++;
    getData(index);
}

document.querySelector('.pre').onclick = function (e) {
    e.preventDefault();
    clearInterval(id);
    index--;
    getData(index);
}


document.querySelector('.submit').onclick = function (e) {
    e.preventDefault();
    flag++;


    let optionsElements = document.getElementsByName('qa');

    for (let i = 0; i < optionsElements.length; i++) {
        if (optionsElements[i].checked) {
            if (optionsElements[i].value == quizData[index].answer) {
                score++;
            }
            break;
        }
    }

    console.log(score);
    clearInterval(id);

    if (index == quizData.length - 1) {
        console.log("flag", flag);

        for (const element of nextQuestion) {
            getData(element);
        }

        if (flag == quizData.length) {

            document.querySelector(".wrapper").innerHTML = `
                <div style="text-align:center; padding-top:120px; font-family:Calibri; color:white;">
            <h1>Quiz Finished</h1>

            <h2>Total Questions : ${quizData.length}</h2>

            <h2>Correct Answers : ${score}</h2>

            <h2>Wrong Answers : ${quizData.length - score}</h2>
        </div>
    `;

        }
        return;
    }
    index++;
    getData(index);
}