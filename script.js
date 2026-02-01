// Game state
let currentQuestionIndex = 0;
let score = 0;
let userAnswers = []; // Store user answers for review if needed later
let shuffledQuestions = [];

// DOM Elements
const questionTextElements = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const submitBtn = document.getElementById('submit-btn');
const nextBtn = document.getElementById('next-btn');
const feedbackContainer = document.getElementById('feedback-container');
const feedbackText = document.getElementById('feedback-text');
const progressBar = document.getElementById('progress-bar');
const progressContainer = document.getElementById('progress-container');
const quizInfo = document.getElementById('quiz-info');
const questionCountDisplay = document.getElementById('question-count');
const scoreDisplay = document.getElementById('score-display');
const quizContainer = document.querySelector('.quiz-container');
const resultContainer = document.getElementById('result-container');
const finalScoreElement = document.getElementById('final-score');
const totalQuestionsElement = document.getElementById('total-questions');
const restartBtn = document.getElementById('restart-btn');
const startScreen = document.getElementById('start-screen');
const domainButtons = document.querySelectorAll('.domain-card');

// Initialize Domain Selection
function initDomainSelection() {
    domainButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const domain = btn.getAttribute('data-domain');
            startQuiz(domain);
        });
    });
}

// Start Quiz with selected domain
function startQuiz(domain) {
    if (typeof quizData === 'undefined' || !quizData || quizData.length === 0) {
        alert("Error: No questions found. Please check if 'questions.js' is loaded correctly.");
        return;
    }

    // Filter questions based on domain
    let filteredQuestions = [];
    if (domain === 'all') {
        filteredQuestions = [...quizData];
    } else {
        filteredQuestions = quizData.filter(q => q.domain === domain);
        if (filteredQuestions.length === 0) {
            alert("No questions found for this domain. Showing all questions instead.");
            filteredQuestions = [...quizData];
        }
    }

    shuffledQuestions = filteredQuestions; // Usually we would shuffle here too

    // Get start index from input
    const startIndexInput = document.getElementById('start-index');
    let startIndex = parseInt(startIndexInput.value) || 1;

    // Validate start index
    if (startIndex < 1) startIndex = 1;
    if (startIndex > shuffledQuestions.length) startIndex = shuffledQuestions.length;

    currentQuestionIndex = startIndex - 1;
    score = 0;
    userAnswers = [];

    // UI Updates
    startScreen.classList.add('hidden');
    quizContainer.classList.remove('hidden');
    progressContainer.classList.remove('hidden');
    quizInfo.classList.remove('hidden');
    resultContainer.classList.add('hidden');

    updateScoreDisplay();
    showQuestion();
}

// Display Current Question
function showQuestion() {
    resetState();

    const currentQuestion = shuffledQuestions[currentQuestionIndex];
    questionTextElements.innerText = currentQuestion.question;

    // Update progress
    const progress = ((currentQuestionIndex) / shuffledQuestions.length) * 100;
    progressBar.style.width = `${progress}%`;
    questionCountDisplay.innerText = `Question ${currentQuestionIndex + 1} of ${shuffledQuestions.length}`;

    // Render Options
    currentQuestion.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.classList.add('option-item');
        optionElement.dataset.index = index;

        const input = document.createElement('input');
        input.type = 'checkbox';
        input.classList.add('option-checkbox');
        input.id = `option-${index}`;
        input.name = 'option';
        input.value = index;

        const label = document.createElement('label');
        label.htmlFor = `option-${index}`;
        label.innerText = option.text;
        label.style.cursor = 'pointer';
        label.style.flex = '1';

        optionElement.appendChild(input);
        optionElement.appendChild(label);

        optionElement.addEventListener('click', (e) => {
            if (e.target !== input) {
                input.checked = !input.checked;
            }
            toggleOptionSelection(optionElement, input.checked);
        });

        input.addEventListener('change', (e) => {
            toggleOptionSelection(optionElement, input.checked);
        });

        optionsContainer.appendChild(optionElement);
    });
}

function toggleOptionSelection(element, isChecked) {
    if (isChecked) {
        element.classList.add('selected');
    } else {
        element.classList.remove('selected');
    }
}

function resetState() {
    optionsContainer.innerHTML = '';
    feedbackContainer.classList.add('hidden');
    feedbackContainer.classList.remove('correct', 'incorrect');
    submitBtn.classList.remove('hidden');
    nextBtn.classList.add('hidden');
}

function checkAnswer() {
    const currentQuestion = shuffledQuestions[currentQuestionIndex];
    const selectedOptions = Array.from(document.querySelectorAll('input[type="checkbox"]:checked')).map(input => parseInt(input.value));

    if (selectedOptions.length === 0) {
        alert("Please select an answer.");
        return;
    }

    const correctOptionIndices = currentQuestion.options
        .map((opt, index) => opt.correct ? index : -1)
        .filter(index => index !== -1);

    selectedOptions.sort((a, b) => a - b);
    correctOptionIndices.sort((a, b) => a - b);

    const isCorrect = JSON.stringify(selectedOptions) === JSON.stringify(correctOptionIndices);

    const allOptionElements = document.querySelectorAll('.option-item');
    allOptionElements.forEach((element, index) => {
        const input = element.querySelector('input');
        input.disabled = true;
        element.style.cursor = 'default';

        if (currentQuestion.options[index].correct) {
            element.classList.add('correct');
        }

        if (input.checked && !currentQuestion.options[index].correct) {
            element.classList.add('incorrect');
        }
    });

    if (isCorrect) {
        score++;
        feedbackText.innerText = "Correct! Good job.";
        feedbackContainer.classList.add('correct');
    } else {
        feedbackText.innerText = `Incorrect. The correct answer(s): \n ${correctOptionIndices.map(i => "- " + currentQuestion.options[i].text).join('\n')}`;
        feedbackContainer.classList.add('incorrect');
    }

    feedbackContainer.classList.remove('hidden');
    updateScoreDisplay();

    submitBtn.classList.add('hidden');
    nextBtn.classList.remove('hidden');
}

function updateScoreDisplay() {
    scoreDisplay.innerText = `Score: ${score}`;
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < shuffledQuestions.length) {
        showQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    quizContainer.classList.add('hidden');
    resultContainer.classList.remove('hidden');
    progressContainer.classList.add('hidden');
    quizInfo.classList.add('hidden');
    finalScoreElement.innerText = score;
    totalQuestionsElement.innerText = shuffledQuestions.length;
}

function restartQuiz() {
    // Return to start screen
    resultContainer.classList.add('hidden');
    startScreen.classList.remove('hidden');
}

// Event Listeners
submitBtn.addEventListener('click', checkAnswer);
nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', restartQuiz);

// Start on load
document.addEventListener('DOMContentLoaded', initDomainSelection);
