// This file handles localStorage operations for the quiz application.

// LocalStorage Management
const StorageManager = {
    LEADERBOARD_KEY: 'quizLeaderboard',
    
    // Save score to leaderboard
    saveScore(score, totalQuestions, difficulty) {
        const leaderboard = this.getLeaderboard();
        const newEntry = {
            score: score,
            total: totalQuestions,
            percentage: Math.round((score / totalQuestions) * 100),
            difficulty: difficulty,
            date: new Date().toISOString(),
            timestamp: Date.now()
        };
        
        leaderboard.push(newEntry);
        leaderboard.sort((a, b) => b.percentage - a.percentage || b.timestamp - a.timestamp);
        
        // Keep top 10 scores
        const topScores = leaderboard.slice(0, 10);
        localStorage.setItem(this.LEADERBOARD_KEY, JSON.stringify(topScores));
        
        return topScores;
    },
    
    // Get leaderboard
    getLeaderboard() {
        const data = localStorage.getItem(this.LEADERBOARD_KEY);
        return data ? JSON.parse(data) : [];
    },
    
    // Clear leaderboard
    clearLeaderboard() {
        localStorage.removeItem(this.LEADERBOARD_KEY);
    },
    
    // Format date
    formatDate(isoString) {
        const date = new Date(isoString);
        const options = { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        return date.toLocaleDateString('en-US', options);
    }
};

console.log('Storage.js loaded successfully');