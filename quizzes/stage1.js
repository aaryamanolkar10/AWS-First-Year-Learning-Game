
const questions = [
    {
        type: "SINGLE CHOICE",
        question: "What is the primary purpose of an Amazon VPC?",
        instruction: "Select one correct answer.",
        options: [
            "To store application files",
            "To create an isolated virtual network",
            "To monitor application performance",
            "To manage database backups"
        ],
        answer: [1]
    },
    {
        type: "SINGLE CHOICE",
        question: "Which AWS component connects a VPC to the internet?",
        instruction: "Select one correct answer.",
        options: [
            "Internet Gateway",
            "Security Group",
            "Route Table",
            "Amazon S3"
        ],
        answer: [0]
    },
    {
        type: "SINGLE CHOICE",
        question: "Which AWS service provides virtual servers to host applications?",
        instruction: "Select one correct answer.",
        options: [
            "Amazon S3",
            "Amazon RDS",
            "Amazon EC2",
            "Amazon CloudWatch"
        ],
        answer: [2]
    },
    {
        type: "MULTIPLE SELECT",
        question: "Which of the following are commonly used VPC components?",
        instruction: "Select all correct answers.",
        options: [
            "Subnets",
            "Route Tables",
            "Internet Gateway",
            "S3 Bucket"
        ],
        answer: [0, 1, 2],
        multiple: true
    },
    {
        type: "TRUE / FALSE",
        question: "A Security Group acts as a virtual firewall that controls inbound and outbound traffic for associated AWS resources.",
        instruction: "Select True or False.",
        options: [
            "True",
            "False"
        ],
        answer: [0]
    }
];

let currentQuestion = 0;
let userAnswers = questions.map(() => []);

const questionNumber = document.getElementById("questionNumber");
const questionType = document.getElementById("questionType");
const questionText = document.getElementById("questionText");
const instruction = document.getElementById("instruction");
const optionsContainer = document.getElementById("optionsContainer");
const progressBar = document.getElementById("progressBar");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

function renderQuestion() {
    const q = questions[currentQuestion];

    questionNumber.textContent =
        `QUESTION ${String(currentQuestion + 1).padStart(2, "0")} / ${questions.length}`;

    questionType.textContent = q.type;
    questionText.textContent = q.question;
    instruction.textContent = q.instruction;

    progressBar.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    optionsContainer.innerHTML = "";

    q.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.className = "option";
        button.textContent = option;

        if (userAnswers[currentQuestion].includes(index)) {
            button.classList.add("selected");
        }

        button.addEventListener("click", () => selectOption(index));

        optionsContainer.appendChild(button);
    });

    prevBtn.disabled = currentQuestion === 0;

    nextBtn.textContent =
        currentQuestion === questions.length - 1
            ? "Submit Quiz"
            : "Next Question →";
}

function selectOption(index) {
    const q = questions[currentQuestion];

    if (q.multiple) {
        const selected = userAnswers[currentQuestion];

        if (selected.includes(index)) {
            userAnswers[currentQuestion] =
                selected.filter(item => item !== index);
        } else {
            userAnswers[currentQuestion].push(index);
        }
    } else {
        userAnswers[currentQuestion] = [index];
    }

    renderQuestion();
}

function nextQuestion() {
    if (userAnswers[currentQuestion].length === 0) {
        alert("Please select an answer first!");
        return;
    }

    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        renderQuestion();
    } else {
        submitQuiz();
    }
}

function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        renderQuestion();
    }
}

function submitQuiz() {
    let score = 0;

    questions.forEach((q, index) => {
        const selected = [...userAnswers[index]].sort((a, b) => a - b);
        const correct = [...q.answer].sort((a, b) => a - b);

        const isCorrect =
            selected.length === correct.length &&
            selected.every((value, i) => value === correct[i]);

        if (isCorrect) score++;
    });

    const percentage = (score / questions.length) * 100;
    const passed = percentage >= 60;

    document.getElementById("quizCard").classList.add("hidden");

    const resultCard = document.getElementById("resultCard");
    resultCard.classList.remove("hidden");

    document.getElementById("resultIcon").textContent =
        passed ? "✓" : "↻";

    document.getElementById("resultTitle").textContent =
        passed ? "Stage Completed!" : "Not Quite There!";

    document.getElementById("resultMessage").textContent =
        passed
            ? "Congratulations! You have successfully completed Stage 1."
            : "You need at least 60% to complete this stage. Try again!";

    document.getElementById("scoreValue").textContent =
        `${score}/${questions.length}`;

    document.getElementById("percentageValue").textContent =
        `${percentage}%`;
}

function retryQuiz() {
    currentQuestion = 0;
    userAnswers = questions.map(() => []);

    document.getElementById("resultCard").classList.add("hidden");
    document.getElementById("quizCard").classList.remove("hidden");

    renderQuestion();
}

prevBtn.addEventListener("click", previousQuestion);
nextBtn.addEventListener("click", nextQuestion);
document.getElementById("retryBtn").addEventListener("click", retryQuiz);

renderQuestion();
