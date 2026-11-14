// For the timer.
let timeLeft = 600;
let timerInterval;

function checkAnswers() {
    clearInterval(timerInterval);
    const quizForm = document.getElementById("quiz-form");
    let score = 0;
    const totalQuestions = 10;
// Store correct answers
    const answers = {
        q1: "b",
        q2: "a",
        q3: "d",
        q4: ["a", "c", "d"]
    };
    // Loop through questions and check answers
    for (let i = 1; i <= totalQuestions; i++) {
        const userAnswer = quizForm["q" + i].value;
        const feedback = document.createElement("p");
        if (userAnswer === answers["q" + i]) {
            score++;
            feedback.innerHTML = `Correct!`;
            feedback.style.color = "green";
        } else {
            feedback.innerHTML = `Incorrect.`;
            feedback.style.color = "red";
        }

        // Append feedback to each question
        document.querySelector(`.question:nth-of-type(${i})`).appendChild(feedback);
    }
    // Display result
    const resultDiv = document.getElementById("result");
    resultDiv.innerHTML = `You scored ${score} out of ${totalQuestions}.`;
}

const quizForm = document.getElementById("quiz-form");
const timerEl = document.getElementById("time");
const resultDiv = document.getElementById("result");

timerInterval = setInterval(() => {
    timeLeft--;
    timerEl.textContent = timeLeft;

    if (timeLeft <= 0) {
        clearInterval(timerInterval);
        quizForm.querySelectorAll("input, button").forEach(control => { control.disabled = true; });
    }
}, 1000);
/*
// The data for the questions.
const quizData = [
    {
        question: "Who was the person that created the first web server CERN httpd?",
        options: ["Robert McCool", "Tim Berners-Lee", "Matt Holt", "Greg Wilkins"],
        answer: "Tim Berners-Lee"
    },
    {
        question: "Which web server was created for speed on Unix and Unix-like platforms?",
        options: ["Zeus Web Server", "Apache HTTP Server", "Nginx", "Caddy"],
        answer: "Zeus Web Server"
    },
    {
        question: "Which of the following is a Java web server?",
        options: ["Lighttpd", "NCSA HTTPd", "IIS Server", "Eclipse Jetty"],
        answer: "Eclipse Jetty"
    },
];

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const submitButton = document.getElementById("submit");

let currentQuestion = 0;
let score = 0;

let timeLeft = 600;
let timerInterval;
const timerEl = document.getElementById('time');
const questionEl = document.querySelector('.question');
const optionsEl = document.querySelector('.options');
const resultMessage = document.getElementById('message');
const resultEl = document.querySelector('.result');
const scoreEl = document.getElementById('score');
const restartButton = document.querySelector('.restart');

// To load the question.
function loadQuestion() {
    if (currentQuestion >= quizData.length) {
        endQuiz();
        return;
    }
    clearInterval(timerInterval);
    timeLeft = 600;
    timerEl.textContent = timeLeft;
    startTimer();
    const currentQuiz = quizData[currentQuestion];
    questionEl.textContent = currentQuiz.question;
    optionsEl.innerHTML = ''; // Clear previous options
    currentQuiz.options.forEach(option => {
        const button = document.createElement('button');
        button.classList.add('option');
        button.textContent = option;
        button.onclick = () => checkAnswer(option);
        optionsEl.appendChild(button);
    });
}

// Check the answer
function checkAnswer(selectedOption) {
    if (selectedOption === quizData[currentQuestion].answer) {
        score++;
    }
    currentQuestion++;
    loadQuestion();
}

// Start the timer
function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        timerEl.textContent = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            endQuiz();
        }
    }, 1000);
}

// End the quiz and show the results
function endQuiz() {
    clearInterval(timerInterval);
    questionEl.style.display = 'none';
    optionsEl.style.display = 'none';
    resultEl.style.display = 'block';
    scoreEl.textContent = score;

    if (score > 3) {
        
    }
    restartButton.style.display = 'block';
}

// Restart the quiz
restartButton.addEventListener('click', () => {
    // Reset variables
    currentQuestion = 0;
    score = 0;
    timeLeft = 600;
    timerEl.textContent = timeLeft;

    // Reset the display
    questionEl.style.display = 'block';
    optionsEl.style.display = 'flex'; // Ensure options are displayed correctly
    resultEl.style.display = 'none';
    restartButton.style.display = 'none';

    // Load the first question
    loadQuestion();
});

// Initialize the quiz with the first question
loadQuestion();
*/