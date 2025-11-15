// Quiz Questions Database
const quizQuestions = [
    {
        question: "What is the capital of France?",
        answers: ["London", "Berlin", "Paris", "Madrid"],
        correct: 2,
        difficulty: "easy"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answers: ["Venus", "Mars", "Jupiter", "Saturn"],
        correct: 1,
        difficulty: "easy"
    },
    {
        question: "What is 2 + 2?",
        answers: ["3", "4", "5", "6"],
        correct: 1,
        difficulty: "easy"
    },
    {
        question: "Who painted the Mona Lisa?",
        answers: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
        correct: 2,
        difficulty: "easy"
    },
    {
        question: "What is the largest ocean on Earth?",
        answers: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
        correct: 3,
        difficulty: "easy"
    },
    {
        question: "How many continents are there?",
        answers: ["5", "6", "7", "8"],
        correct: 2,
        difficulty: "easy"
    },
    {
        question: "What is the color of the sky on a clear day?",
        answers: ["Green", "Blue", "Red", "Yellow"],
        correct: 1,
        difficulty: "easy"
    },
    {
        question: "How many legs does a spider have?",
        answers: ["6", "8", "10", "12"],
        correct: 1,
        difficulty: "easy"
    },
    {
        question: "What is the chemical symbol for water?",
        answers: ["H2O", "O2", "CO2", "H2"],
        correct: 0,
        difficulty: "easy"
    },
    {
        question: "Which animal is known as the 'King of the Jungle'?",
        answers: ["Tiger", "Elephant", "Lion", "Bear"],
        correct: 2,
        difficulty: "easy"
    },
    {
        question: "What is the chemical symbol for gold?",
        answers: ["Go", "Gd", "Au", "Ag"],
        correct: 2,
        difficulty: "medium"
    },
    {
        question: "In which year did World War II end?",
        answers: ["1943", "1944", "1945", "1946"],
        correct: 2,
        difficulty: "medium"
    },
    {
        question: "What is the smallest prime number?",
        answers: ["0", "1", "2", "3"],
        correct: 2,
        difficulty: "medium"
    },
    {
        question: "Which programming language is known as the 'language of the web'?",
        answers: ["Python", "Java", "JavaScript", "C++"],
        correct: 2,
        difficulty: "medium"
    },
    {
        question: "What is the speed of light in vacuum?",
        answers: ["299,792,458 m/s", "300,000,000 m/s", "299,000,000 m/s", "298,792,458 m/s"],
        correct: 0,
        difficulty: "medium"
    },
    {
        question: "Who developed the theory of relativity?",
        answers: ["Isaac Newton", "Niels Bohr", "Albert Einstein", "Stephen Hawking"],
        correct: 2,
        difficulty: "medium"
    },
    {
        question: "What is the powerhouse of the cell?",
        answers: ["Nucleus", "Ribosome", "Mitochondria", "Endoplasmic Reticulum"],
        correct: 2,
        difficulty: "medium"
    },
    {
        question: "How many bones are in the adult human body?",
        answers: ["206", "208", "210", "212"],
        correct: 0,
        difficulty: "medium"
    },
    {
        question: "What is the capital of Australia?",
        answers: ["Sydney", "Melbourne", "Canberra", "Brisbane"],
        correct: 2,
        difficulty: "medium"
    },
    {
        question: "Which element has the atomic number 1?",
        answers: ["Helium", "Hydrogen", "Oxygen", "Carbon"],
        correct: 1,
        difficulty: "medium"
    },
    {
        question: "What is the Heisenberg Uncertainty Principle related to?",
        answers: ["Thermodynamics", "Quantum Mechanics", "Classical Mechanics", "Relativity"],
        correct: 1,
        difficulty: "hard"
    },
    {
        question: "Which element has the highest melting point?",
        answers: ["Tungsten", "Carbon", "Osmium", "Rhenium"],
        correct: 1,
        difficulty: "hard"
    },
    {
        question: "What is the time complexity of Quick Sort in the average case?",
        answers: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"],
        correct: 1,
        difficulty: "hard"
    },
    {
        question: "In Greek mythology, who is the god of the underworld?",
        answers: ["Zeus", "Poseidon", "Hades", "Apollo"],
        correct: 2,
        difficulty: "hard"
    },
    {
        question: "What is the most abundant gas in Earth's atmosphere?",
        answers: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Argon"],
        correct: 2,
        difficulty: "hard"
    },
    {
        question: "Which country has won the most FIFA World Cups?",
        answers: ["Germany", "Argentina", "Brazil", "Italy"],
        correct: 2,
        difficulty: "hard"
    },
    {
        question: "What is the square root of 144?",
        answers: ["10", "11", "12", "13"],
        correct: 2,
        difficulty: "hard"
    },
    {
        question: "Who wrote 'Romeo and Juliet'?",
        answers: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
        correct: 1,
        difficulty: "hard"
    },
    {
        question: "What is the formula for calculating the area of a circle?",
        answers: ["πr", "2πr", "πr²", "πd"],
        correct: 2,
        difficulty: "hard"
    },
    {
        question: "Which gas do plants absorb from the atmosphere?",
        answers: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
        correct: 2,
        difficulty: "hard"
    }
];

let currentQuestionIndex = 0;
let score = 0;

function displayQuestion() {
    const questionContainer = document.getElementById('question-container');
    const question = questions[currentQuestionIndex];
    
    questionContainer.innerHTML = `
        <h2>${question.question}</h2>
        <ul>
            ${question.answers.map((answer, index) => `<li onclick="checkAnswer(${index})">${answer}</li>`).join('')}
        </ul>
        <p>Question ${currentQuestionIndex + 1} of ${questions.length}</p>
    `;
}

function checkAnswer(selectedIndex) {
    const question = questions[currentQuestionIndex];
    if (selectedIndex === question.correct) {
        score++;
    }
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        displayQuestion();
    } else {
        showScore();
    }
}

function showScore() {
    const questionContainer = document.getElementById('question-container');
    questionContainer.innerHTML = `
        <h2>Your Score: ${score} out of ${questions.length}</h2>
        <button onclick="restartQuiz()">Restart Quiz</button>
    `;
    saveScore();
}

function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    displayQuestion();
}

function saveScore() {
    const scores = JSON.parse(localStorage.getItem('quizScores')) || [];
    scores.push(score);
    localStorage.setItem('quizScores', JSON.stringify(scores));
}

document.addEventListener('DOMContentLoaded', displayQuestion);

// Shuffle array function
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

// Get questions by difficulty
function getQuestionsByDifficulty(difficulty, count = 10) {
    let filteredQuestions;
    
    if (difficulty === 'easy') {
        filteredQuestions = quizQuestions.filter(q => q.difficulty === 'easy');
    } else if (difficulty === 'medium') {
        filteredQuestions = quizQuestions.filter(q => q.difficulty === 'easy' || q.difficulty === 'medium');
    } else {
        filteredQuestions = [...quizQuestions];
    }
    
    const shuffled = shuffleArray(filteredQuestions);
    return shuffled.slice(0, Math.min(count, shuffled.length));
}

// Shuffle answers for a question
function shuffleAnswers(question) {
    const answers = [...question.answers];
    const correctAnswer = answers[question.correct];
    
    const shuffled = shuffleArray(answers);
    const newCorrectIndex = shuffled.indexOf(correctAnswer);
    
    return {
        ...question,
        answers: shuffled,
        correct: newCorrectIndex
    };
}

console.log('Quiz.js loaded successfully');