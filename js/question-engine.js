// Question Engine - Handles question loading and management with modern ES6+ features
class QuestionEngine {
    // Private fields for better encapsulation
    #questions = new Map();
    #currentTopic = 'bitops';
    #currentQuestionIndex = 0;
    #score = 0;
    #answeredQuestions = new Set();
    #skippedQuestions = new Set();
    
    constructor() {
        // Public getters for controlled access
        Object.defineProperties(this, {
            currentTopic: { 
                get: () => this.#currentTopic,
                enumerable: true 
            },
            currentQuestionIndex: { 
                get: () => this.#currentQuestionIndex,
                enumerable: true 
            },
            score: { 
                get: () => this.#score,
                enumerable: true 
            }
        });
    }

    async loadQuestions() {
        try {
            console.log('Loading questions...');
            // Use Promise.all for parallel loading and modern destructuring
            const [
                { bitopsQuestions },
                { serialQuestions },
                { framesQuestions },
                { interactiveQuestions }
            ] = await Promise.all([
                import('../data/questions/bitops.js'),
                import('../data/questions/serial.js'),
                import('../data/questions/frames.js'),
                import('../data/questions/interactive.js')
            ]);
            
            console.log('Loaded interactiveQuestions:', interactiveQuestions);
            
            // Use Map for better performance
            this.#questions.set('bitops', bitopsQuestions);
            this.#questions.set('serial', serialQuestions);
            this.#questions.set('frames', framesQuestions);
            this.#questions.set('interactive', interactiveQuestions);
            
            console.log('All questions loaded successfully');
            return true;
        } catch (error) {
            console.error('Failed to load questions:', error);
            return false;
        }
    }

    selectTopic(topic) {
        console.log('Available topics:', Array.from(this.#questions.keys()));
        console.log('Requested topic:', topic);
        if (!this.#questions.has(topic)) {
            console.error(`Topic '${topic}' not found`);
            return false;
        }
        
        this.#currentTopic = topic;
        this.#currentQuestionIndex = 0;
        this.#answeredQuestions.clear();
        this.#skippedQuestions.clear();
        this.#score = 0;
        
        return true;
    }

    getCurrentQuestion() {
        const topicQuestions = this.#questions.get(this.#currentTopic);
        return topicQuestions?.[this.#currentQuestionIndex];
    }

    getTotalQuestions() {
        const topicQuestions = this.#questions.get(this.#currentTopic);
        return topicQuestions?.length || 0;
    }

    isQuestionAnswered() {
        return this.#answeredQuestions.has(this.#currentQuestionIndex);
    }

    isQuestionSkipped() {
        return this.#skippedQuestions.has(this.#currentQuestionIndex);
    }

    markQuestionSkipped() {
        this.#skippedQuestions.add(this.#currentQuestionIndex);
    }

    markQuestionAnswered(isCorrect) {
        this.#answeredQuestions.add(this.#currentQuestionIndex);
        if (isCorrect) {
            this.#score++;
        }
    }

    canGoNext() {
        return this.#currentQuestionIndex < this.getTotalQuestions() - 1;
    }

    canGoPrevious() {
        return this.#currentQuestionIndex > 0;
    }

    nextQuestion() {
        if (this.canGoNext()) {
            this.#currentQuestionIndex++;
            return true;
        }
        return false;
    }

    previousQuestion() {
        if (this.canGoPrevious()) {
            this.#currentQuestionIndex--;
            return true;
        }
        return false;
    }

    getProgress() {
        const total = this.getTotalQuestions();
        return total > 0 ? ((this.#currentQuestionIndex + 1) / total) * 100 : 0;
    }

    getScore() {
        const total = this.getTotalQuestions();
        return {
            correct: this.#score,
            total,
            skipped: this.#skippedQuestions.size,
            percentage: total > 0 ? Math.round((this.#score / total) * 100) : 0
        };
    }

    isLastQuestion() {
        return this.#currentQuestionIndex === this.getTotalQuestions() - 1;
    }

    reset() {
        this.#currentQuestionIndex = 0;
        this.#score = 0;
        this.#answeredQuestions.clear();
        this.#skippedQuestions.clear();
    }
}

export default QuestionEngine;