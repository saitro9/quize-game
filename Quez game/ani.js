const questions = [
    {
        question: "What is the capital of France?",
        options: ["Berlin", "Madrid", "Paris", "Rome"],
        answer: "Paris"
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Venus", "Mars", "Jupiter", "Saturn"],
        answer: "Mars"
    },
    {
        question: "What is 5 + 3?",
        options: ["5", "8", "9", "10"],
        answer: "8"
    },
    {question: "which planet has oxygen?",
        options: ["Pluto", "Venus", "Mercury", "Earth"],
      answer: "Earth"
    },
    {
        question: "how many bones do humans have?",
        options: ["60", "206", "800", "85"],
        answer: "206"
    },
    {
        question: "How many hearts does an octopus have?",
        options: ["3", "7", "4", "9"],
        answer: "3"
    },
    {
        question: "What is the Legislative capital of South Africa?",
        options: ["Bloemfontein", "Durban", "Pretoria", "Cape Town"],
        answer: "Cape Town"
    },
    {
        question: "Where is the musician Black Coffee from?",
        options: ["Pinetown", "Umlazi", "Chatsworth", "Kwamashu"],
        answer: "Umlazi"
    },
    {
        question: "What is the capital of England?",
        options: ["London", "Chelsea", "Manchester", "Rome"],
        answer: "London"
    },
    {
        question: "Who is the president of South Africa?",
        options: ["Thabo Mbeki", "Cyril Ramaphosa", "Julius Malema", "Jacob Zuma"],
        answer: "Cyril Ramaphosa"
    }

];

let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 20;
let timerInterval;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    timeLeft = 20;
    document.getElementById("final-score").style.display = "none";
    document.getElementById("restart-btn").style.display = "none";
    document.getElementById("question-container").style.display = "block";
    resetTimer();
    showQuestion();
    startTimer();
}

function showQuestion() {
    const questionData = questions[currentQuestionIndex];
    document.getElementById("question").textContent = questionData.question;
    const optionsContainer = document.getElementById("options");
    optionsContainer.innerHTML = "";
    document.getElementById("feedback").textContent = "";

    questionData.options.forEach(option => {
        const button = document.createElement("div");
        button.classList.add("option");
        button.textContent = option;
        button.onclick = () => checkAnswer(option);
        optionsContainer.appendChild(button);
    });
}

function checkAnswer(selectedOption) {
    const questionData = questions[currentQuestionIndex];
    if (selectedOption === questionData.answer) {
        score++;
        document.getElementById("feedback").textContent = "✅ Correct!";
    } else {
        document.getElementById("feedback").textContent = "❌ Wrong!";
    }

    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            resetTimer();
            showQuestion();
        } else {
            endQuiz();
        }
    }, 1000);
}

function startTimer() {
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        timeLeft--;
        document.getElementById("timer").textContent = timeLeft;
        if (timeLeft <= 0) {
            currentQuestionIndex++;
            if (currentQuestionIndex < questions.length) {
                resetTimer();
                showQuestion();
            } else {
                endQuiz();
            }
        }
    }, 1000);
}
function resetTimer() {
    timeLeft = 20;
    document.getElementById("timer").textContent = timeLeft;
}

function endQuiz() {
    clearInterval(timerInterval);
    document.getElementById("question-container").style.display = "none";
    document.getElementById("final-score").style.display = "block";
    document.getElementById("final-score").textContent =
  "Your final score: " + score + " / " + questions.length;
    document.getElementById("restart-btn").style.display = "inline-block";
}

document.getElementById("restart-btn").onclick = startQuiz;

startQuiz();
