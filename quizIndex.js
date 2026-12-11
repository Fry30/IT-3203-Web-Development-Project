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

// To find and calculate the answers.
const quizForm = document.getElementById("quiz-form");

// For the timer.
const timerEl = document.getElementById("time");

// For the results.
const resultDiv = document.getElementById("results");

// For the restart button.
const restartButton = document.getElementById("restart-button");

// The amount of time for the quiz.
let timeLeft = quizDuration;

// To start and end the timer.
let timerInterval;

// The score for the quiz.
let score = 0;

// To end the quiz.
let quizEnded = false;

// This function calculates each of the questions for the score.
function calculateScore() {
    let calculatedScore = 0;

    // To check the multiple-choice questions.
    for (const question of ["q1", "q2", "q3", "q4"]) {
        const selected = quizForm.querySelector(`input[name="${question}"]:checked`);
        if (selected?.value === answers[question]) {
            calculatedScore++;
        } else {

            // To store the incorrect answers into an array to show them at the end.
            incorrectAnswers.push({
                question: quizForm.querySelector(`input[name="${question}"]`).closest(".question").querySelector("p").textContent.trim(),
                yourAnswer: selected ? selected.closest("label").textContent.trim(): "N/A",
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
        const getQ5AnswerText = (values) => values.length ? values.map((value) => quizForm.querySelector(
                `input[name="q5"][value="${value}"]`
            ).closest("label").textContent.trim()).join(", ") : "N/A";

        // To store the incorrect answers into an array to show them at the end.
        incorrectAnswers.push({
            question: quizForm.querySelector('input[name="q5"]').closest(".question").querySelector("p").textContent.trim(),
            yourAnswer: getQ5AnswerText(selectedCheckboxes),
            correctAnswer: getQ5AnswerText(answers.q5)
        });
    }

    // The second part of checking the multiple-choice questions so the questions are not out of order in the
    // incorrect answers list.
    for (const mcQuestion of ["q6", "q7", "q8"]) {
        const selected = quizForm.querySelector(`input[name="${mcQuestion}"]:checked`);
        if (selected?.value === answers[mcQuestion]) {
            calculatedScore++;
        } else {

            // To store the incorrect answers into an array to show them at the end.
            incorrectAnswers.push({
                question: quizForm.querySelector(`input[name="${mcQuestion}"]`)
                .closest(".question").querySelector("p").textContent.trim(),
                yourAnswer: selected ? selected.closest("label").textContent.trim() : "N/A",
                correctAnswer: quizForm.querySelector(
                    `input[name="${mcQuestion}"][value="${answers[mcQuestion]}"]`
                ).closest("label").textContent.trim()
            });
        }
    }

    // To check the fill in the blank questions.
    for (const textQuestion of ["q9", "q10"]) {
        const answerInput = quizForm.querySelector(`input[name="${textQuestion}"]`);
        const selected = quizForm.querySelector(`input[name="${textQuestion}"]:checked`);
        const textAnswer = (selected?.value ?? answerInput?.value ?? "").trim();

        if (textAnswer === answers[textQuestion]) {
            calculatedScore++;
        } else {
    
            const questionText = answerInput ?.closest(".question") ?.querySelector("p") ?.textContent.trim() || "Question";
            
            // To store the incorrect answers into an array to show them at the end.
            incorrectAnswers.push({ question: questionText,

                // To display the user's answer. If the user did not select an answer, a message will display.
                yourAnswer: textAnswer || "N/A",
                correctAnswer: answers[textQuestion]
            });
        }
    }

    return calculatedScore;
}

// This function applies the answer colors after the quiz is submitted.
function markAnswers() {
    for (const question of ["q1", "q2", "q3", "q4", "q5", "q6", "q7", "q8"]) {
        const correctAnswers = Array.isArray(answers[question])
            ? answers[question]
            : [answers[question]];

        quizForm.querySelectorAll(`input[name="${question}"]`).forEach((input) => {
            const label = input.closest("label");
            if (correctAnswers.includes(input.value)) {
                label.classList.add("correct");
                label.style.color = "green";
            } else if (input.checked) {
                label.classList.add("incorrect");
                label.style.color = "red";
            }
        });
    }

    for (const question of ["q9", "q10"]) {
        const answerInput = quizForm.querySelector(`input[name="${question}"]`);
        const isCorrect = answerInput.value.trim() === answers[question];
        answerInput.classList.add(isCorrect ? "correct" : "incorrect");
        answerInput.style.color = isCorrect ? "green" : "red";
    }
}

// This function checks the answers after the quiz is done.
function checkAnswers() {
    if (quizEnded) {
        return;
    }
    
    // This calls the function to calculate the score.
    score = calculateScore();
    endQuiz();
}

// This function ends the quiz.
function endQuiz() {
    if (quizEnded) {
        return;
    }
    
    // To stop the timer.
    quizEnded = true;
    clearInterval(timerInterval);

    // To show which answers are correct and incorrect.
    markAnswers();
    
    // To display the results.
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

        // To show the answer the user chose, and the correct answer if the question was incorrect.
        const list = document.createElement("ul");
        for (const answer of incorrectAnswers) {
            const item = document.createElement("li");
            const questionText = document.createTextNode(`${answer.question} Your answer: `);
            const yourAnswer = document.createElement("span");
            yourAnswer.classList.add("incorrect");
            yourAnswer.style.color = "red";
            yourAnswer.textContent = answer.yourAnswer;
            const correctAnswerText = document.createTextNode(". Correct answer: ");
            const correctAnswer = document.createElement("span");
            correctAnswer.classList.add("correct");
            correctAnswer.style.color = "green";
            correctAnswer.textContent = answer.correctAnswer;

            item.append(
                questionText,
                yourAnswer,
                correctAnswerText,
                correctAnswer,
                "."
            );
            list.append(item);
        }
        resultDiv.append(list);

        
    }
     // For the time spent on the quiz.
    const timeSpent = 600 - timeLeft;
    
    // To calculate the time spent.
    const minutes = Math.floor(timeSpent / 60);
    const seconds = String(timeSpent % 60).padStart(2, "0");
    
    // To show the user how much time he or she spent on the quiz.
    const timeMessage = document.createElement("p");
    timeMessage.textContent = `Time spent: ${minutes}:${seconds}`;
    resultDiv.append(timeMessage);
    
    // To make the restart button appear.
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
        
        // The quiz ends when the timer reaches zero.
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
    quizForm.querySelectorAll(".correct, .incorrect").forEach((element) => {
        element.classList.remove("correct", "incorrect");
        element.style.removeProperty("color");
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

// To restart the quiz.
restartButton.addEventListener("click", restartQuiz);
startTimer();