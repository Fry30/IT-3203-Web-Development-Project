// This javascript file handles all the functionality of the quiz.

// The quiz time limit.
const quizDuration = 600;

// The total number of questions in the quiz.
const totalQuestions = 10;

// The answers to each question.
const answers = {
    q1: "b",
    q2: "a",
    q3: "d",
    q4: "a",
    q5: ["a", "c", "d"],
    q6: "c",
    q7: "d",
    q8: "b",
    q9: "They serve as the identifiers for devices on a network.",
    q10: "Static content is any file that is stored on a server which includes HTML files and images."
};

// To store the incorrect answers.
const incorrectAnswers = [];

const quizForm = document.getElementById("quiz-form");
const timerEl = document.getElementById("time");
const resultDiv = document.getElementById("result");
const restartButton = document.getElementById("restart-button");

let timeLeft = quizDuration;
let timerInterval;
let score = 0;
let quizEnded = false;

function calculateScore() {
    let calculatedScore = 0;

    // To check the multiple-choice questions.
    for (const question of ["q1", "q2", "q3", "q4", "q6", "q7", "q8"]) {
        const selected = quizForm.querySelector(`input[name="${question}"]:checked`);
        if (selected?.value === answers[question]) {
            calculatedScore++;
        } else {

            // To store the incorrect answers into an array to show them at the end.
            incorrectAnswers.push({
                question: quizForm.querySelector(`input[name="${question}"]`)
                    .closest(".question").querySelector("p").textContent.trim(),
                yourAnswer: selected
                    ? selected.closest("label").textContent.trim()
                    : "N/A",
                correctAnswer: quizForm.querySelector(
                    `input[name="${question}"][value="${answers[question]}"]`
                ).closest("label").textContent.trim()
            });
        }
    }

    // To check the multi-select question.
    const selectedCheckboxes = Array.from(
        quizForm.querySelectorAll('input[name="q5"]:checked')
    ).map((checkbox) => checkbox.value);
    const q5IsCorrect =
        selectedCheckboxes.length === answers.q5.length &&
        answers.q5.every((answer) => selectedCheckboxes.includes(answer));
    if (q5IsCorrect) {
        calculatedScore++;
    } else {
        // To display the user's answer. If the user did not select an answer, a message will display.
        const getQ5AnswerText = (values) => values.length
            ? values.map((value) => quizForm.querySelector(
                `input[name="q5"][value="${value}"]`
            ).closest("label").textContent.trim()).join(", ")
            : "N/A";
        incorrectAnswers.push({
            question: quizForm.querySelector('input[name="q5"]')
                .closest(".question").querySelector("p").textContent.trim(),
            yourAnswer: getQ5AnswerText(selectedCheckboxes),
            correctAnswer: getQ5AnswerText(answers.q5)
        });
    }

    // To check the fill in the blank questions.
    for (const textQuestion of ["q9", "q10"]) {
        const answerInput = quizForm.querySelector(`input[name="${textQuestion}"]`);
        const selected = quizForm.querySelector(`input[name="${textQuestion}"]:checked`);
        const textAnswer = (selected?.value ?? answerInput?.value ?? "").trim();

        if (textAnswer === answers[textQuestion]) {
            calculatedScore++;
        } else {
            // To store the incorrect answers into an array to show them at the end.
            const questionText = answerInput
                ?.closest(".question")
                ?.querySelector("p")
                ?.textContent.trim() || "Question";

            incorrectAnswers.push({
                question: questionText,

                // To display the user's answer. If the user did not select an answer, a message will display.
                yourAnswer: textAnswer || "N/A",
                correctAnswer: answers[textQuestion]
            });
        }
    }

    return calculatedScore;
}

// This function checks the answers after the quiz is done.
function checkAnswers() {
    if (quizEnded) {
        return;
    }

    score = calculateScore();
    endQuiz();
}

// This function ends the quiz.
function endQuiz() {
    if (quizEnded) {
        return;
    }

    quizEnded = true;
    clearInterval(timerInterval);

    resultDiv.replaceChildren();
    const summary = document.createElement("p");

    // Shows the user his or her score and whether he or she passed the quiz.
    summary.textContent = `You scored ${score} out of ${totalQuestions}.` +
        `${score > 5 ? " Congratulations! You passed!" : " Sorry. You failed."}`;
    resultDiv.append(summary);
    
    // To show the user the answers he or she got wrong.
    if (incorrectAnswers.length) {
        const heading = document.createElement("p");
        heading.textContent = "Incorrect answers:";
        resultDiv.append(heading);

        const list = document.createElement("ul");
        for (const answer of incorrectAnswers) {
            const item = document.createElement("li");
            item.textContent = `${answer.question} Your answer: ${answer.yourAnswer}. ` +
                `Correct answer: ${answer.correctAnswer}.`;
            list.append(item);
        }
        resultDiv.append(list);

        
    }
    
    const timeSpent = 600 - timeLeft;
    
    // To calculate the time spent.
    const minutes = Math.floor(timeSpent / 60);
    const seconds = String(timeSpent % 60).padStart(2, "0");
    
    // To show the user how much time he or she spent on the quiz.
    const timeMessage = document.createElement("p");
    timeMessage.textContent = `Time spent: ${minutes}:${seconds}.`;
    resultDiv.append(timeMessage);

    restartButton.hidden = false;
    quizForm.querySelectorAll("input, button").forEach((control) => {
        control.disabled = true;
    });
}

// To start the timer.
function startTimer() {
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        timeLeft--;
        timerEl.textContent = timeLeft;

        if (timeLeft <= 0) {
            score = calculateScore();
            endQuiz();
        }
    }, 1000);
}

// To restart the quiz.
function restartQuiz() {
    quizForm.reset();
    quizForm.querySelectorAll("input, button").forEach((control) => {
        control.disabled = false;
    });

    // How the timer and score will reset.
    score = 0;
    timeLeft = quizDuration;
    quizEnded = false;
    incorrectAnswers.length = 0;
    timerEl.textContent = timeLeft;
    resultDiv.replaceChildren();
    restartButton.hidden = true;
    startTimer();
}

restartButton.addEventListener("click", restartQuiz);
startTimer();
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