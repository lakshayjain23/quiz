const questions = [

    {
        question: "1. What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Multi Language",
            "Home Text Markup Language"
        ],
        answer: 0
    },

    {
        question: "2. Which language is used to style a web page?",
        options: ["HTML", "CSS", "Java", "Python"],
        answer: 1
    },

    {
        question: "3. Which HTML tag creates a link?",
        options: ["<img>", "<p>", "<a>", "<h1>"],
        answer: 2
    },

    {
        question: "4. Which symbol is used for an ID selector in CSS?",
        options: [".", "#", "*", "&"],
        answer: 1
    },

    {
        question: "5. Which keyword declares a variable in JavaScript?",
        options: ["style", "design", "let", "select"],
        answer: 2
    }

];


const questionsContainer =
    document.getElementById("questions-container");

const submitButton =
    document.getElementById("submit-btn");

const restartButton =
    document.getElementById("restart-btn");

const resultSection =
    document.getElementById("result");

const scoreText =
    document.getElementById("score");

const quizSection =
    document.getElementById("quiz");


function displayQuestions() {

    questionsContainer.innerHTML = "";

    questions.forEach((item, questionIndex) => {

        const questionDiv = document.createElement("div");
        questionDiv.className = "question";

        const heading = document.createElement("h3");
        heading.textContent = item.question;

        questionDiv.appendChild(heading);

        item.options.forEach((option, optionIndex) => {

            const label = document.createElement("label");
            label.className = "option";

            const radio = document.createElement("input");

            radio.type = "radio";
            radio.name = "question" + questionIndex;
            radio.value = optionIndex;

            label.appendChild(radio);
            label.appendChild(
                document.createTextNode(option)
            );

            questionDiv.appendChild(label);

        });

        questionsContainer.appendChild(questionDiv);

    });

}


function submitQuiz() {

    let score = 0;

    questions.forEach((item, questionIndex) => {

        const selectedOption = document.querySelector(
            'input[name="question' +
            questionIndex + '"]:checked'
        );

        if (
            selectedOption &&
            Number(selectedOption.value) === item.answer
        ) {
            score++;
        }

    });

    scoreText.textContent =
        "Your score is " + score +
        " out of " + questions.length + ".";

    quizSection.classList.add("hidden");

    resultSection.classList.remove("hidden");

}


function restartQuiz() {

    resultSection.classList.add("hidden");

    quizSection.classList.remove("hidden");

    displayQuestions();

}


submitButton.addEventListener("click", submitQuiz);

restartButton.addEventListener("click", restartQuiz);

displayQuestions();
