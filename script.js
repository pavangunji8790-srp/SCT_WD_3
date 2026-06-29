// =======================
// Quiz Data
// =======================

const quizData = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Transfer Markup Language",
            "Home Tool Markup Language"
        ],
        answers: ["Hyper Text Markup Language"],
        multi: false
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "CSS", "Java", "Python"],
        answers: ["CSS"],
        multi: false
    },
    {
        question: "Which of the following are JavaScript frameworks?",
        options: ["React", "Angular", "HTML", "CSS"],
        answers: ["React", "Angular"],
        multi: true
    },
    {
        question: "Which company developed Java?",
        options: ["Microsoft", "Apple", "Sun Microsystems", "Google"],
        answers: ["Sun Microsystems"],
        multi: false
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Computer Style Sheets",
            "Creative Style Sheets",
            "Cascading Style Sheets",
            "Colorful Style Sheets"
        ],
        answers: ["Cascading Style Sheets"],
        multi: false
    },
    {
        question: "Which HTML tags are used in forms?",
        options: ["<form>", "<input>", "<video>", "<audio>"],
        answers: ["<form>", "<input>"],
        multi: true
    },
    {
        question: "Which symbol is used for IDs in CSS?",
        options: [".", "#", "*", "@"],
        answers: ["#"],
        multi: false
    },
    {
        question: "Which method selects an element by ID?",
        options: [
            "querySelectorAll()",
            "getElementById()",
            "getElementsByClassName()",
            "selectElement()"
        ],
        answers: ["getElementById()"],
        multi: false
    },
    {
        question: "Which keywords can declare variables in JavaScript?",
        options: ["var", "let", "const", "integer"],
        answers: ["var", "let", "const"],
        multi: true
    },
    {
        question: "Which HTML tag is used to insert an image?",
        options: ["<img>", "<image>", "<picture>", "<src>"],
        answers: ["<img>"],
        multi: false
    }
];

// =======================
// DOM Elements
// =======================

const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question");
const optionsContainer = document.getElementById("options-container");

const progress = document.getElementById("progress");

const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const submitBtn = document.getElementById("submit-btn");

const quizBox = document.getElementById("quiz-box");
const resultBox = document.getElementById("result-box");

const scoreText = document.getElementById("score-text");
const percentageText = document.getElementById("percentage-text");
const performanceText = document.getElementById("performance-text");

const restartBtn = document.getElementById("restart-btn");
const timerElement = document.getElementById("timer");

// =======================
// Variables
// =======================

let currentQuestion = 0;
let userAnswers = new Array(quizData.length).fill(null);

let timeLeft = 600;
let timerInterval;

// =======================
// Timer
// =======================

function startTimer() {

    timerElement.textContent = "10:00";

    timerInterval = setInterval(() => {

        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;

        timerElement.textContent =
            `${minutes}:${seconds.toString().padStart(2, "0")}`;

        timeLeft--;

        if (timeLeft < 0) {

            clearInterval(timerInterval);
            showResult();

        }

    }, 1000);

}

// =======================
// Load Question
// =======================

function loadQuestion() {

    const currentQuiz = quizData[currentQuestion];

    progress.textContent =
        `Question ${currentQuestion + 1} of ${quizData.length}`;

    questionNumber.textContent =
        `Question ${currentQuestion + 1}`;

    questionText.textContent =
        currentQuiz.question;

    optionsContainer.innerHTML = "";

    currentQuiz.options.forEach(option => {

        const label = document.createElement("label");
        label.classList.add("option-label");

        const input = document.createElement("input");

        input.type = currentQuiz.multi ? "checkbox" : "radio";
        input.name = "answer";
        input.value = option;

        if (
            userAnswers[currentQuestion] &&
            userAnswers[currentQuestion].includes(option)
        ) {

            input.checked = true;
            label.classList.add("selected");

        }

        input.addEventListener("change", () => {

            if (!currentQuiz.multi) {

                document.querySelectorAll(".option-label")
                    .forEach(item => item.classList.remove("selected"));

            }

            if (input.checked) {

                label.classList.add("selected");

            } else {

                label.classList.remove("selected");

            }

        });

        const span = document.createElement("span");
        span.classList.add("option-text");
        span.textContent = option;

        label.appendChild(input);
        label.appendChild(span);

        optionsContainer.appendChild(label);

    });

    prevBtn.disabled = currentQuestion === 0;

    if (currentQuestion === quizData.length - 1) {

        nextBtn.classList.add("hidden");
        submitBtn.classList.remove("hidden");

    } else {

        nextBtn.classList.remove("hidden");
        submitBtn.classList.add("hidden");

    }

}
// =======================
// Next Button
// =======================

nextBtn.addEventListener("click", () => {

    const selectedAnswers = [];

    document
        .querySelectorAll("#options-container input:checked")
        .forEach(input => {
            selectedAnswers.push(input.value);
        });

    
    userAnswers[currentQuestion] = selectedAnswers;

    currentQuestion++;
    loadQuestion();

});

// =======================
// Previous Button
// =======================

prevBtn.addEventListener("click", () => {

    const selectedAnswers = [];

    document
        .querySelectorAll("#options-container input:checked")
        .forEach(input => {
            selectedAnswers.push(input.value);
        });

    userAnswers[currentQuestion] = selectedAnswers;

    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }

});

// =======================
// Submit Quiz
// =======================

submitBtn.addEventListener("click", () => {

    const selectedAnswers = [];

    document
        .querySelectorAll("#options-container input:checked")
        .forEach(input => {
            selectedAnswers.push(input.value);
        });

   
    userAnswers[currentQuestion] = selectedAnswers;

    showResult();

});

// =======================
// Show Result
// =======================

function showResult() {

    clearInterval(timerInterval);

    let score = 0;

    quizData.forEach((question, index) => {

        const userAnswer = userAnswers[index] || [];

        const isCorrect =
            userAnswer.length === question.answers.length &&
            userAnswer.every(answer =>
                question.answers.includes(answer)
            );

        if (isCorrect) {
            score++;
        }

    });

    quizBox.classList.add("hidden");
    resultBox.classList.remove("hidden");

    const percentage = ((score / quizData.length) * 100).toFixed(2);

    let performance = "";

    if (percentage >= 80) {

        performance =
            "Excellent! You have a strong understanding of Web Development.";

    } else if (percentage >= 60) {

        performance =
            "Good Job! Keep practicing to improve further.";

    } else if (percentage >= 40) {

        performance =
            "Average Performance. Keep learning and practicing.";

    } else {

        performance =
            "Needs Improvement. Review the concepts and try again.";

    }

    scoreText.textContent =
        `Score : ${score} / ${quizData.length}`;

    percentageText.textContent =
        `Percentage : ${percentage}%`;

    performanceText.textContent =
        performance;

}

// =======================
// Restart Quiz
// =======================

restartBtn.addEventListener("click", () => {

    clearInterval(timerInterval);

    currentQuestion = 0;

    userAnswers =
        new Array(quizData.length).fill(null);

    timeLeft = 600;

    quizBox.classList.remove("hidden");
    resultBox.classList.add("hidden");

    loadQuestion();

    startTimer();

});

// =======================
// Initialize Quiz
// =======================

loadQuestion();
startTimer();