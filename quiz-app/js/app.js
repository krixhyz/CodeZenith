// Quiz Application Main Logic
class QuizApp {
    constructor() {
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.questions = [];
        this.selectedDifficulty = 'easy';
        this.timer = null;
        this.timeLeft = 30;
        this.correctAnswers = 0;
        this.wrongAnswers = 0;
        
        console.log('QuizApp initialized');
        this.initializeElements();
        this.attachEventListeners();
        this.setDefaultDifficulty();
    }
    
    initializeElements() {
        // Screens
        this.startScreen = document.getElementById('start-screen');
        this.quizScreen = document.getElementById('quiz-screen');
        this.resultsScreen = document.getElementById('results-screen');
        this.leaderboardScreen = document.getElementById('leaderboard-screen');
        
        // Buttons
        this.startBtn = document.getElementById('start-btn');
        this.nextBtn = document.getElementById('next-btn');
        this.restartBtn = document.getElementById('restart-btn');
        this.leaderboardBtn = document.getElementById('leaderboard-btn');
        this.viewLeaderboardBtn = document.getElementById('view-leaderboard-btn');
        this.backToHomeBtn = document.getElementById('back-to-home-btn');
        
        // Difficulty buttons
        this.difficultyBtns = document.querySelectorAll('.difficulty-btn');
        
        // Quiz elements
        this.questionText = document.getElementById('question-text');
        this.answerButtons = document.getElementById('answer-buttons');
        this.questionCounter = document.getElementById('question-counter');
        this.timerElement = document.getElementById('timer');
        this.currentScoreElement = document.getElementById('current-score');
        this.progressFill = document.getElementById('progress-fill');
        
        // Results elements
        this.finalScoreElement = document.getElementById('final-score');
        this.scoreMessage = document.getElementById('score-message');
        this.correctCountElement = document.getElementById('correct-count');
        this.wrongCountElement = document.getElementById('wrong-count');
        this.accuracyElement = document.getElementById('accuracy');
        
        // Leaderboard
        this.leaderboardList = document.getElementById('leaderboard-list');
        
        console.log('Elements initialized');
    }
    
    attachEventListeners() {
        this.startBtn.addEventListener('click', () => {
            console.log('Start button clicked');
            this.startQuiz();
        });
        this.nextBtn.addEventListener('click', () => this.nextQuestion());
        this.restartBtn.addEventListener('click', () => this.restart());
        this.leaderboardBtn.addEventListener('click', () => this.showLeaderboard());
        this.viewLeaderboardBtn.addEventListener('click', () => this.showLeaderboard());
        this.backToHomeBtn.addEventListener('click', () => this.showScreen(this.startScreen));
        
        this.difficultyBtns.forEach(btn => {
            btn.addEventListener('click', (e) => this.selectDifficulty(e.target));
        });
        
        console.log('Event listeners attached');
    }
    
    setDefaultDifficulty() {
        // Set easy as default selected difficulty
        const easyBtn = document.querySelector('.difficulty-btn[data-difficulty="easy"]');
        if (easyBtn) {
            easyBtn.classList.add('selected');
            console.log('Default difficulty set to easy');
        }
    }
    
    selectDifficulty(btn) {
        this.difficultyBtns.forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        this.selectedDifficulty = btn.dataset.difficulty;
        console.log('Difficulty selected:', this.selectedDifficulty);
    }
    
    startQuiz() {
        console.log('Starting quiz with difficulty:', this.selectedDifficulty);
        
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.correctAnswers = 0;
        this.wrongAnswers = 0;
        
        // Get and shuffle questions
        this.questions = getQuestionsByDifficulty(this.selectedDifficulty, 10);
        console.log('Questions loaded:', this.questions.length);
        
        if (this.questions.length === 0) {
            alert('No questions available for this difficulty level.');
            return;
        }
        
        this.questions = this.questions.map(q => shuffleAnswers(q));
        console.log('Questions shuffled');
        
        this.showScreen(this.quizScreen);
        this.showQuestion();
    }
    
    showQuestion() {
        this.resetTimer();
        this.startTimer();
        
        const question = this.questions[this.currentQuestionIndex];
        this.questionText.textContent = question.question;
        
        // Update progress
        const progress = ((this.currentQuestionIndex + 1) / this.questions.length) * 100;
        this.progressFill.style.width = `${progress}%`;
        
        // Update question counter
        this.questionCounter.textContent = `Question ${this.currentQuestionIndex + 1} of ${this.questions.length}`;
        
        // Update current score
        this.currentScoreElement.textContent = `Score: ${this.score}`;
        
        // Clear previous answers
        this.answerButtons.innerHTML = '';
        
        // Create answer buttons
        question.answers.forEach((answer, index) => {
            const button = document.createElement('button');
            button.classList.add('answer-btn');
            button.textContent = answer;
            button.dataset.index = index;
            button.addEventListener('click', () => this.selectAnswer(index));
            this.answerButtons.appendChild(button);
        });
        
        this.nextBtn.classList.add('hidden');
    }
    
    selectAnswer(selectedIndex) {
        clearInterval(this.timer);
        
        const question = this.questions[this.currentQuestionIndex];
        const buttons = this.answerButtons.querySelectorAll('.answer-btn');
        
        // Disable all buttons
        buttons.forEach(btn => btn.disabled = true);
        
        // Check if answer is correct
        if (selectedIndex === question.correct) {
            buttons[selectedIndex].classList.add('correct');
            this.score++;
            this.correctAnswers++;
        } else {
            if (selectedIndex >= 0) {
                buttons[selectedIndex].classList.add('wrong');
            }
            buttons[question.correct].classList.add('correct');
            this.wrongAnswers++;
        }
        
        // Update current score
        this.currentScoreElement.textContent = `Score: ${this.score}`;
        
        // Show next button
        if (this.currentQuestionIndex < this.questions.length - 1) {
            this.nextBtn.classList.remove('hidden');
        } else {
            setTimeout(() => this.showResults(), 1500);
        }
    }
    
    nextQuestion() {
        this.currentQuestionIndex++;
        this.showQuestion();
    }
    
    startTimer() {
        this.timeLeft = 30;
        this.updateTimerDisplay();
        
        this.timer = setInterval(() => {
            this.timeLeft--;
            this.updateTimerDisplay();
            
            if (this.timeLeft <= 5) {
                this.timerElement.classList.add('warning');
            }
            
            if (this.timeLeft <= 0) {
                clearInterval(this.timer);
                this.selectAnswer(-1); // Auto-select wrong answer
            }
        }, 1000);
    }
    
    resetTimer() {
        clearInterval(this.timer);
        this.timeLeft = 30;
        this.timerElement.classList.remove('warning');
    }
    
    updateTimerDisplay() {
        this.timerElement.textContent = `⏱️ ${this.timeLeft}s`;
    }
    
    showResults() {
        this.resetTimer();
        
        // Save score to leaderboard
        StorageManager.saveScore(this.score, this.questions.length, this.selectedDifficulty);
        
        // Display results
        this.finalScoreElement.textContent = this.score;
        this.correctCountElement.textContent = this.correctAnswers;
        this.wrongCountElement.textContent = this.wrongAnswers;
        
        const accuracy = Math.round((this.correctAnswers / this.questions.length) * 100);
        this.accuracyElement.textContent = `${accuracy}%`;
        
        // Set message based on score
        let message = '';
        if (accuracy >= 90) {
            message = '🌟 Outstanding! You\'re a quiz master!';
        } else if (accuracy >= 70) {
            message = '👍 Great job! Well done!';
        } else if (accuracy >= 50) {
            message = '😊 Good effort! Keep practicing!';
        } else {
            message = '💪 Don\'t give up! Try again!';
        }
        this.scoreMessage.textContent = message;
        
        this.showScreen(this.resultsScreen);
    }
    
    showLeaderboard() {
        const leaderboard = StorageManager.getLeaderboard();
        
        if (leaderboard.length === 0) {
            this.leaderboardList.innerHTML = '<p style="text-align: center; color: #666;">No scores yet. Play a quiz to get started!</p>';
        } else {
            this.leaderboardList.innerHTML = leaderboard.map((entry, index) => `
                <div class="leaderboard-item">
                    <div class="leaderboard-rank">#${index + 1}</div>
                    <div class="leaderboard-info">
                        <div class="leaderboard-score">${entry.score}/${entry.total} (${entry.percentage}%)</div>
                        <div class="leaderboard-date">${StorageManager.formatDate(entry.date)}</div>
                    </div>
                    <div class="leaderboard-difficulty ${entry.difficulty}">${entry.difficulty.toUpperCase()}</div>
                </div>
            `).join('');
        }
        
        this.showScreen(this.leaderboardScreen);
    }
    
    restart() {
        this.showScreen(this.startScreen);
    }
    
    showScreen(screen) {
        [this.startScreen, this.quizScreen, this.resultsScreen, this.leaderboardScreen].forEach(s => {
            s.classList.remove('active');
        });
        screen.classList.add('active');
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded');
    new QuizApp();
});