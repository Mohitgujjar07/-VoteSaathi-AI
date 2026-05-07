/**
 * quiz.js - Gamified Quiz v2 with Confetti
 */

const QuizModule = {
    currentQuestions: [],
    currentIndex: 0,
    score: 0,
    sessionId: null,

    init(sessionId) {
        this.sessionId = sessionId;
        this.setupContainer = document.getElementById('quiz-setup');
        this.contentContainer = document.getElementById('quiz-content');
        this.startBtn = document.getElementById('start-quiz-btn');

        if (!this.startBtn) return;
        this.startBtn.addEventListener('click', () => this.startQuiz());
    },

    async startQuiz() {
        const difficultyEl = document.querySelector('input[name="difficulty"]:checked');
        const difficulty = difficultyEl ? difficultyEl.value : 'Medium';
        
        const categoryEl = document.getElementById('quiz-category');
        const category = categoryEl ? categoryEl.value : 'General';

        this.startBtn.disabled = true;
        this.startBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Generating...';

        try {
            const response = await fetch('/api/quiz/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ difficulty, category, session_id: this.sessionId })
            });

            const data = await response.json();
            this.currentQuestions = data.questions;
            this.currentIndex = 0;
            this.score = 0;

            this.setupContainer.classList.add('hidden');
            this.contentContainer.classList.remove('hidden');
            this.renderQuestion();
        } catch (e) {
            App.showToast("Failed to generate quiz. Try again.", "error");
            this.startBtn.disabled = false;
            this.startBtn.innerText = 'Start Quiz';
        }
    },

    renderQuestion() {
        if (this.currentIndex >= this.currentQuestions.length) {
            this.showResult();
            return;
        }

        const q = this.currentQuestions[this.currentIndex];
        const progress = ((this.currentIndex + 1) / this.currentQuestions.length) * 100;

        this.contentContainer.innerHTML = `
            <div style="margin-bottom: 24px;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                    <span style="background: var(--bg-card); color: var(--saffron); padding: 4px 12px; border-radius: var(--radius-full); font-size: 12px; font-weight: 700; border: 1px solid var(--border-saffron);">
                        Q ${this.currentIndex + 1} of ${this.currentQuestions.length}
                    </span>
                    <span style="font-size: 12px; color: var(--text-muted); font-weight: 600;">${Math.round(progress)}% Complete</span>
                </div>
                <div class="quiz-progress-bar-bg" role="progressbar" aria-valuenow="${Math.round(progress)}" aria-valuemin="0" aria-valuemax="100">
                    <div class="quiz-progress-bar-fill" style="width: ${progress}%;"></div>
                </div>
            </div>
            
            <div class="vs-card" style="padding: 32px; text-align: center; max-width: 640px; margin: 0 auto; animation: viewEnter 400ms ease-out;">
                <h3 class="quiz-question">${q.question}</h3>
                <div class="options-grid" style="display: flex; flex-direction: column; gap: 12px;">
                    ${q.options.map((opt, i) => `
                        <button class="quiz-option" onclick="QuizModule.handleAnswer(${i})">
                            <div class="quiz-option-prefix">${String.fromCharCode(65 + i)}</div>
                            <span>${opt}</span>
                        </button>
                    `).join('')}
                </div>
            </div>
        `;
    },

    async handleAnswer(index) {
        const q = this.currentQuestions[this.currentIndex];
        const buttons = this.contentContainer.querySelectorAll('.quiz-option');
        
        buttons.forEach(btn => btn.disabled = true);
        
        if (index === q.correct_index) {
            buttons[index].classList.add('correct');
            this.score++;
        } else {
            buttons[index].classList.add('wrong');
            buttons[q.correct_index].classList.add('correct');
        }

        const explanation = document.createElement('div');
        explanation.className = 'vs-card vs-card-accent';
        explanation.style.cssText = 'padding: 20px; margin-top: 20px; animation: slideDown 0.4s ease-out; border-left: 4px solid var(--gold); background: var(--bg-elevated);';
        explanation.innerHTML = `
            <div style="display: flex; gap: 12px; align-items: flex-start;">
                <span style="font-size: 20px;">💡</span>
                <p style="font-size: 14px; line-height: 1.6; color: var(--text-secondary); text-align: left; margin: 0;">${q.explanation}</p>
            </div>
            <button class="btn-primary" onclick="QuizModule.nextQuestion()" style="margin-top: 16px; width: 100%;">Next Question →</button>
        `;
        this.contentContainer.appendChild(explanation);
    },

    nextQuestion() {
        this.currentIndex++;
        this.renderQuestion();
    },

    async showResult() {
        this.contentContainer.innerHTML = '<div class="vs-card skeleton" style="height: 300px;"></div>';
        
        try {
            const response = await fetch('/api/quiz/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ session_id: this.sessionId, answers: [], questions: this.currentQuestions })
            });

            const result = await response.json();
            
            if (this.score >= 4) this.triggerConfetti();

            this.contentContainer.innerHTML = `
                <div class="vs-card vs-card-accent" style="padding: 40px; text-align: center; max-width: 600px; margin: 0 auto; animation: viewEnter 500ms ease-out;">
                    <div style="font-size: 64px; margin-bottom: 16px;">${this.getBadgeIcon(result.badge)}</div>
                    <h2 style="font-size: 32px; font-weight: 800; background: linear-gradient(135deg, var(--saffron), var(--gold)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin-bottom: 8px;">${result.badge}</h2>
                    <div style="font-size: 48px; font-weight: 800; color: var(--text-primary); margin: 20px 0;" id="final-score-count">0 / ${this.currentQuestions.length}</div>
                    <p style="color: var(--text-secondary); margin-bottom: 32px; line-height: 1.6;">${result.feedback}</p>
                    <div style="display: flex; flex-direction: column; gap: 12px;">
                        <button class="btn-primary" onclick="QuizModule.reset()"><i class="fa-solid fa-rotate"></i> Try Another Quiz</button>
                        <button class="btn-secondary" onclick="QuizModule.share('${result.badge}', ${this.score})"><i class="fa-solid fa-share-nodes"></i> Share Score</button>
                    </div>
                </div>
            `;

            this.animateScore(this.score, this.currentQuestions.length);
        } catch (e) {
            this.contentContainer.innerHTML = `
                <div class="vs-card" style="text-align: center; padding: 40px;">
                    <h2 style="margin-bottom: 20px;">Quiz Finished!</h2>
                    <p style="margin-bottom: 24px;">Your Score: ${this.score} / ${this.currentQuestions.length}</p>
                    <button class="btn-primary" onclick="QuizModule.reset()">Try Again</button>
                </div>
            `;
        }
    },

    triggerConfetti() {
        if (typeof confetti === 'undefined') return;
        const count = 200;
        const defaults = { origin: { y: 0.7 } };

        function fire(particleRatio, opts) {
            confetti({
                ...defaults,
                ...opts,
                particleCount: Math.floor(count * particleRatio),
                colors: ["#FF6B00", "#138808", "#FFB300", "#1a237e", "#FFFFFF"]
            });
        }

        fire(0.25, { spread: 26, startVelocity: 55 });
        fire(0.2, { spread: 60 });
        fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
        fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
        fire(0.1, { spread: 120, startVelocity: 45 });
    },

    animateScore(final, total) {
        let current = 0;
        const el = document.getElementById('final-score-count');
        if (!el) return;
        const interval = setInterval(() => {
            if (current >= final) {
                clearInterval(interval);
                el.innerText = `${final} / ${total}`;
            } else {
                current++;
                el.innerText = `${current} / ${total}`;
            }
        }, 150);
    },

    getBadgeIcon(badge) {
        if (badge.includes("Champion")) return "🏆";
        if (badge.includes("Expert")) return "🥇";
        if (badge.includes("Informed")) return "🥈";
        return "🥉";
    },

    reset() {
        this.setupContainer.classList.remove('hidden');
        this.contentContainer.classList.add('hidden');
        this.startBtn.disabled = false;
        this.startBtn.innerText = 'Start Quiz';
    },

    share(badge, score) {
        const text = `I just earned the ${badge} badge on VoteSaathi AI! I scored ${score}/5 on the voter knowledge quiz. Test your knowledge too! 🇮🇳 #VoteSaathi`;
        if (navigator.share) {
            navigator.share({ title: 'VoteSaathi AI Score', text: text, url: window.location.href });
        } else {
            navigator.clipboard.writeText(text);
            App.showToast("Score copied to clipboard!", "success");
        }
    }
};

window.QuizModule = QuizModule;
