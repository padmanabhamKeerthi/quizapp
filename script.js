const quiz = [
    {
        question: "What is HTML?",
        options: ["Programming Language", "Markup Language", "Database", "OS"],
        answer: 1
    },
    {
        question: "What is CSS used for?",
        options: ["Logic", "Database", "Styling", "Server"],
        answer: 2
    }
];

let currentQuestion = 0;

const questionEl = document.getElementById("question");
const optionButtons = document.querySelectorAll(".option");
const resultEl = document.getElementById("result");

function loadQuestion() {
    resultEl.textContent = "";
    const q = quiz[currentQuestion];
    questionEl.textContent = q.question;

    optionButtons.forEach((btn, index) => {
        btn.textContent = q.options[index];
    });
}

function checkAnswer(selected) {
    if (selected === quiz[currentQuestion].answer) {
        resultEl.textContent = "✅ Correct!";
    } else {
        resultEl.textContent = "❌ Wrong!";
    }
}

function nextQuestion() {
    currentQuestion++;
    if (currentQuestion < quiz.length) {
        loadQuestion();
    } else {
        questionEl.textContent = "Quiz Finished 🎉";
        document.querySelector(".options").style.display = "none";
        resultEl.textContent = "";
    }
}

loadQuestion();
