/**
 * app.js - Core Logic v2.2 (Midnight Bharat)
 */

const App = {
    state: {
        sessionId: null,
        persona: 'general',
        language: 'en',
        history: [],
        currentView: 'chat',
        autoSpeak: false,
        languages: [
            { code: 'EN', name: 'English', native: 'English', icon: '🇮🇳' },
            { code: 'HI', name: 'Hindi', native: 'हिन्दी', icon: '🇮🇳' },
            { code: 'BN', name: 'Bengali', native: 'বাংলা', icon: '🇮🇳' },
            { code: 'TE', name: 'Telugu', native: 'తెలుగు', icon: '🇮🇳' },
            { code: 'MR', name: 'Marathi', native: 'मराठी', icon: '🇮🇳' },
            { code: 'TA', name: 'Tamil', native: 'தமிழ்', icon: '🇮🇳' },
            { code: 'GU', name: 'Gujarati', native: 'ગુજરાતી', icon: '🇮🇳' },
            { code: 'KN', name: 'Kannada', native: 'ಕನ್ನಡ', icon: '🇮🇳' },
            { code: 'ML', name: 'Malayalam', native: 'മലയാളം', icon: '🇮🇳' },
            { code: 'PA', name: 'Punjabi', native: 'ਪੰਜਾਬੀ', icon: '🇮🇳' }
        ]
    },

    translations: {
        en: {
            "namaste": "Namaste!",
            "subtitle": "I'm VoteSaathi, your election companion.<br>How can I help you today?",
            "chat_tab": "Chat", "timeline_tab": "Timeline", "booth_tab": "Booth", 
            "quiz_tab": "Quiz", "checklist_tab": "Checklist", "news_tab": "News"
        },
        hi: {
            "namaste": "नमस्ते!",
            "subtitle": "मैं वोटसाथी हूँ, आपका चुनाव साथी।<br>आज मैं आपकी क्या मदद कर सकता हूँ?",
            "chat_tab": "चैट", "timeline_tab": "समयरेखा", "booth_tab": "बूथ", 
            "quiz_tab": "क्विज़", "checklist_tab": "चेकलिस्ट", "news_tab": "समाचार"
        },
        te: {
            "namaste": "నమస్తే!",
            "subtitle": "నేను ఓట్‌సాథిని, మీ ఎన్నికల తోడును.<br>ఈరోజు నేను మీకు ఎలా సహాయపడగలను?",
            "chat_tab": "చాట్", "timeline_tab": "కాలక్రమం", "booth_tab": "బూత్", 
            "quiz_tab": "క్విజ్", "checklist_tab": "చెక్‌లిస్ట్", "news_tab": "వార్తలు"
        }
        // Add other languages as needed
    },

    async init() {
        this.initSession();
        this.initViews();
        this.initEventListeners();
        this.initToasts();
        this.initPWAPrompt();
        this.initLanguageSelector();
        this.initTextarea();
        
        await this.loadInitialData();
        this.renderInitialSuggestions();
        
        window.NewsModule.init();
        
        console.log("VoteSaathi AI v2.2.0 Initialized.");
    },

    initSession() {
        let sid = localStorage.getItem('votesaathi_session_id') || self.crypto.randomUUID();
        localStorage.setItem('votesaathi_session_id', sid);
        this.state.sessionId = sid;
        
        const savedPersona = sessionStorage.getItem('votesaathi_persona');
        if (savedPersona) this.updatePersona(savedPersona);

        const savedLang = localStorage.getItem('votesaathi_language') || 'en';
        this.setLanguage(savedLang, false);

        const savedAutoSpeak = localStorage.getItem('votesaathi_autospeak') === 'true';
        this.state.autoSpeak = savedAutoSpeak;
        const toggle = document.getElementById('auto-speak-toggle');
        if (toggle) toggle.classList.toggle('on', savedAutoSpeak);
    },

    initViews() {
        this.initTabNavigation();
    },

    initTabNavigation() {
        const tabs = document.querySelectorAll('.tab-item');
        if (tabs.length === 0) return;

        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const viewId = tab.getAttribute('data-view');
                if (viewId) this.switchView(viewId);
            });
        });

        // Set initial view
        this.switchView('view-chat');
    },

    switchView(viewId) {
        // Hide all views
        document.querySelectorAll('.app-view').forEach(view => {
            view.classList.remove('active');
            view.setAttribute('aria-hidden', 'true');
        });

        // Deactivate all tabs
        document.querySelectorAll('.tab-item').forEach(tab => {
            tab.classList.remove('active');
            tab.setAttribute('aria-selected', 'false');
        });

        // Show target view
        const targetView = document.getElementById(viewId);
        if (targetView) {
            targetView.classList.add('active');
            targetView.setAttribute('aria-hidden', 'false');
        } else {
            console.error(`VoteSaathi: View not found — #${viewId}`);
            return;
        }

        // Activate matching tab
        const targetTab = document.querySelector(`.tab-item[data-view="${viewId}"]`);
        if (targetTab) {
            targetTab.classList.add('active');
            targetTab.setAttribute('aria-selected', 'true');
        }

        this.state.currentView = viewId;
        this.onViewEnter(viewId);
    },

    onViewEnter(viewId) {
        switch (viewId) {
            case 'view-news':
                if (window.NewsModule) window.NewsModule.fetchNews(window.NewsModule.currentCategory);
                break;
            case 'view-timeline':
                if (window.TimelineModule) window.TimelineModule.init();
                break;
            case 'view-quiz':
                if (window.QuizModule) window.QuizModule.init(this.state.sessionId);
                break;
            case 'view-checklist':
                if (window.ChecklistModule && window.appData) window.ChecklistModule.init(window.appData.states);
                break;
            case 'view-booth':
                if (window.BoothModule && window.appData) window.BoothModule.init(window.appData.states);
                break;
        }
    },

    initEventListeners() {
        // Chat
        const sendBtn = document.getElementById('send-btn');
        const textarea = document.getElementById('chat-textarea');
        const micBtn = document.getElementById('mic-btn');

        if (sendBtn) sendBtn.addEventListener('click', () => this.handleSendMessage());
        
        if (textarea) {
            textarea.addEventListener('input', () => {
                const btn = document.getElementById('send-btn');
                if (btn) btn.disabled = textarea.value.trim() === '';
                this.autoResizeTextarea(textarea);
            });
            
            textarea.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    this.handleSendMessage();
                }
            });
        }

        // Mic
        if (micBtn) {
            micBtn.addEventListener('click', () => {
                if (window.VoiceModule) window.VoiceModule.startListening();
            });
        }

        // Settings Toggle
        document.getElementById('settings-btn').addEventListener('click', () => this.toggleSettings(true));
        document.getElementById('close-settings').addEventListener('click', () => this.toggleSettings(false));
        document.getElementById('settings-backdrop').addEventListener('click', () => {
            this.toggleSettings(false);
            document.getElementById('lang-dropdown').classList.add('hidden');
        });

        // Auto-speak Toggle
        document.getElementById('auto-speak-toggle').addEventListener('click', (e) => {
            this.state.autoSpeak = !this.state.autoSpeak;
            e.currentTarget.classList.toggle('on', this.state.autoSpeak);
            localStorage.setItem('votesaathi_autospeak', this.state.autoSpeak);
        });

        // Persona Reset
        document.getElementById('reset-persona-btn').addEventListener('click', () => {
            sessionStorage.removeItem('votesaathi_persona');
            location.reload();
        });
    },

    initTextarea() {
        const textarea = document.getElementById('chat-textarea');
        this.autoResizeTextarea(textarea);
    },

    autoResizeTextarea(textarea) {
        textarea.style.height = '24px';
        textarea.style.height = (textarea.scrollHeight) + 'px';
    },

    initLanguageSelector() {
        const pill = document.getElementById('lang-pill');
        const dropdown = document.getElementById('lang-dropdown');
        const drawerList = document.getElementById('drawer-lang-list');
        
        pill.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdown.classList.toggle('hidden');
        });

        const populate = (container, isDropdown) => {
            container.innerHTML = this.state.languages.map(l => `
                <div class="lang-option ${this.state.language === l.code.toLowerCase() ? 'active' : ''}" 
                    data-code="${l.code.toLowerCase()}" role="option" aria-selected="${this.state.language === l.code.toLowerCase()}">
                    <span>${l.icon}</span>
                    <span>${isDropdown ? l.code : l.native}</span>
                </div>
            `).join('');

            container.querySelectorAll('.lang-option').forEach(opt => {
                opt.addEventListener('click', () => {
                    this.setLanguage(opt.getAttribute('data-code'));
                    if (isDropdown) dropdown.classList.add('hidden');
                });
            });
        };

        populate(dropdown, true);
        populate(drawerList, false);

        document.addEventListener('click', () => dropdown.classList.add('hidden'));
        
        // Add minimal dropdown styles if missing
        if (!document.getElementById('lang-dropdown-styles')) {
            const style = document.createElement('style');
            style.id = 'lang-dropdown-styles';
            style.textContent = `
                .lang-dropdown { position: absolute; top: 100%; left: 0; width: 140px; background: var(--bg-elevated); border: 1px solid var(--border-strong); border-radius: var(--radius-md); padding: 6px; box-shadow: var(--shadow-lg); z-index: 200; margin-top: 8px; }
                .lang-dropdown.hidden { display: none; }
                .lang-option { padding: 8px 12px; border-radius: var(--radius-sm); font-size: 13px; display: flex; align-items: center; gap: 8px; cursor: pointer; color: var(--text-secondary); transition: var(--t-fast); }
                .lang-option:hover { background: var(--bg-card); color: var(--text-saffron); }
                .lang-option.active { background: var(--saffron-glow); color: var(--text-saffron); font-weight: 600; }
            `;
            document.head.appendChild(style);
        }
    },

    setLanguage(code, notify = true) {
        this.state.language = code;
        localStorage.setItem('votesaathi_language', code);
        document.documentElement.lang = code;
        
        const lang = this.state.languages.find(l => l.code.toLowerCase() === code);
        if (lang) {
            document.getElementById('current-lang-code').innerText = lang.code;
            document.getElementById('current-lang-icon').innerText = lang.icon;
            this.translateUI(code);
        }

        document.querySelectorAll('.lang-option').forEach(opt => {
            const isActive = opt.getAttribute('data-code') === code;
            opt.classList.toggle('active', isActive);
            opt.setAttribute('aria-selected', isActive);
        });

        if (notify) this.showToast(`Language: ${lang.name}`, "saffron");
    },

    translateUI(code) {
        const t = this.translations[code] || this.translations['en'];
        
        // Update welcome screen
        const title = document.querySelector('.empty-title');
        if (title) title.innerHTML = `${t.namaste} <span class="native-emoji">🙏</span>`;
        
        const subtitle = document.querySelector('.empty-subtitle');
        if (subtitle) subtitle.innerHTML = t.subtitle;

        // Update tabs
        const tabNames = {
            "view-chat": t.chat_tab,
            "view-timeline": t.timeline_tab,
            "view-booth": t.booth_tab,
            "view-quiz": t.quiz_tab,
            "view-checklist": t.checklist_tab,
            "view-news": t.news_tab
        };

        document.querySelectorAll('.tab-item').forEach(tab => {
            const viewId = tab.getAttribute('data-view');
            const nameEl = tab.querySelector('.tab-name');
            if (nameEl && tabNames[viewId]) nameEl.innerText = tabNames[viewId];
        });
    },

    toggleSettings(open) {
        const drawer = document.getElementById('settings-drawer');
        const backdrop = document.getElementById('settings-backdrop');
        
        if (open) {
            drawer.classList.add('open');
            backdrop.classList.add('open');
        } else {
            drawer.classList.remove('open');
            backdrop.classList.remove('open');
        }
    },

    initToasts() {
        this.toastContainer = document.getElementById('toast-container');
    },

    showToast(message, type = 'saffron') {
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.style.cssText = 'position: fixed; bottom: 84px; left: 50%; transform: translateX(-50%); background: var(--bg-card); color: var(--text-primary); border-radius: var(--radius-md); padding: 12px 20px; box-shadow: var(--shadow-lg); border-left: 3px solid var(--saffron); z-index: 500; font-size: 13px; min-width: 200px; animation: msgSlideUp 0.3s ease-out;';
        
        toast.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="color: var(--saffron); font-weight: 700;">•</span>
                <span>${message}</span>
            </div>
        `;
        
        this.toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translate(-50%, 10px)';
            toast.style.transition = 'all 0.3s ease-in';
            setTimeout(() => toast.remove(), 300);
        }, 3500);
    },

    initPWAPrompt() {
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            const deferredPrompt = e;
            
            setTimeout(() => {
                if (localStorage.getItem('votesaathi_pwa_dismissed')) return;
                
                const banner = document.createElement('div');
                banner.className = 'vs-card vs-card-accent';
                banner.style.cssText = 'position: fixed; bottom: 84px; left: 16px; right: 16px; z-index: 200; animation: msgSlideUp 0.5s ease-out;';
                banner.innerHTML = `
                    <div style="display: flex; gap: 12px; align-items: center;">
                        <span style="font-size: 24px;">📱</span>
                        <div style="flex: 1;">
                            <p style="font-size: 14px; font-weight: 600; color: var(--text-primary);">Install VoteSaathi AI</p>
                            <p style="font-size: 12px; color: var(--text-muted);">Quick access for polling day!</p>
                        </div>
                        <div style="display: flex; gap: 8px;">
                            <button class="btn-ghost" id="pwa-no" style="padding: 6px 10px; font-size: 11px;">Later</button>
                            <button class="btn-primary" id="pwa-yes" style="padding: 6px 12px; font-size: 11px;">Install</button>
                        </div>
                    </div>
                `;
                document.body.appendChild(banner);
                
                document.getElementById('pwa-no').onclick = () => { banner.remove(); localStorage.setItem('votesaathi_pwa_dismissed', 'true'); };
                document.getElementById('pwa-yes').onclick = () => { deferredPrompt.prompt(); banner.remove(); };
            }, 30000);
        });
    },

    async loadInitialData() {
        try {
            const res = await fetch('/api/data');
            const data = await res.json();
            window.appData = data;

            window.TimelineModule.init();
            window.BoothModule.init(data.states);
            window.QuizModule.init(this.state.sessionId);
            window.ChecklistModule.init(data.states);
            
        } catch (e) {
            this.showToast("Connection issue", "red");
        }
    },

    renderInitialSuggestions() {
        const container = document.getElementById('initial-suggestions');
        const suggestions = [
            { t: "Register to vote", e: "📝" },
            { t: "Check Voter ID status", e: "🆔" },
            { t: "First-timer guide", e: "👶" },
            { t: "Booth facilities", e: "♿" }
        ];
        
        container.innerHTML = suggestions.map(s => `
            <div class="empty-chip" onclick="App.quickAsk('${s.t}')">
                <span class="empty-chip-icon">${s.e}</span>
                <span class="empty-chip-text">${s.t}</span>
            </div>
        `).join('');
    },

    quickAsk(text) {
        document.getElementById('chat-textarea').value = text;
        this.handleSendMessage();
    },

    async handleSendMessage() {
        const textarea = document.getElementById('chat-textarea');
        const message = textarea.value.trim();
        if (!message) return;

        textarea.value = '';
        this.autoResizeTextarea(textarea);
        document.getElementById('send-btn').disabled = true;
        
        document.getElementById('chat-empty-state')?.remove();
        this.addMessage(message, 'user');
        
        this.showTyping(true);

        try {
            const response = await fetch('/api/chat/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    session_id: this.state.sessionId,
                    user_message: message,
                    history: this.state.history,
                    persona: this.state.persona,
                    language: this.state.language
                })
            });

            const data = await response.json();
            this.showTyping(false);
            
            this.addMessage(data.reply, 'ai', data.suggestions);
            
            this.state.history.push({ role: "user", parts: [message] });
            this.state.history.push({ role: "model", parts: [data.reply] });

            if (!sessionStorage.getItem('votesaathi_persona')) this.checkPersona(message);
            if (this.state.autoSpeak) window.VoiceModule.speak(data.reply, this.state.language);
            
            this.checkForNewsContext(data.reply);

        } catch (e) {
            this.showTyping(false);
            this.addMessage("I'm having trouble connecting. Check your internet.", 'ai');
        }
    },

    showTyping(show) {
        const inner = document.getElementById('chat-messages-inner');
        let indicator = document.getElementById('typing-indicator');
        
        if (show) {
            if (!indicator) {
                indicator = document.createElement('div');
                indicator.id = 'typing-indicator';
                indicator.className = 'typing-indicator';
                indicator.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';
                inner.appendChild(indicator);
            }
            document.getElementById('chat-messages').scrollTop = document.getElementById('chat-messages').scrollHeight;
        } else if (indicator) {
            indicator.remove();
        }
    },

    checkForNewsContext(reply) {
        const keywords = ["announced", "2026", "2025", "election commission", "news", "update"];
        if (keywords.some(k => reply.toLowerCase().includes(k))) {
            const container = document.querySelector('.message-ai:last-child');
            if (container) {
                const chips = document.createElement('div');
                chips.className = 'suggestion-chips';
                chips.innerHTML = `<button class="suggestion-chip" onclick="App.switchView('news')">📰 View Related News</button>`;
                container.appendChild(chips);
            }
        }
    },

    async checkPersona(message) {
        try {
            const res = await fetch(`/api/chat/detect-persona?message=${encodeURIComponent(message)}`, { method: 'POST' });
            const data = await res.json();
            this.updatePersona(data.persona);
        } catch (e) {}
    },

    updatePersona(persona) {
        this.state.persona = persona;
        sessionStorage.setItem('votesaathi_persona', persona);
        
        const container = document.getElementById('persona-pill-container');
        const badgeLabels = { first_timer: '🌱 First-time', rural_voter: '🌾 Rural', nri_voter: '✈️ NRI', general: '🗳️ Voter' };
        
        container.innerHTML = `
            <button class="header-icon-btn" style="width: auto; padding: 0 12px; font-size: 12px; font-weight: 600; color: var(--text-saffron); border-color: var(--border-saffron);" onclick="App.toggleSettings(true)">
                ${badgeLabels[persona] || '🗳️ Voter'}
            </button>
        `;
        
        const label = document.getElementById('detected-persona-label');
        if (label) label.innerText = `Persona: ${badgeLabels[persona] || 'Voter'}`;
    },

    addMessage(text, side, suggestions = []) {
        const inner = document.getElementById('chat-messages-inner');
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        if (side === 'ai') {
            const msgDiv = document.createElement('div');
            msgDiv.className = 'message-ai';
            msgDiv.innerHTML = `
                <div class="message-ai-label">VoteSaathi AI</div>
                <div class="message-ai-bubble">
                    ${text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>')}
                </div>
                <div class="message-ai-meta">
                    <span class="message-time">${time}</span>
                    <button class="speak-btn" onclick="window.VoiceModule.speak('${text.replace(/'/g, "\\'")}', '${this.state.language}')" aria-label="Listen">
                        <i class="fa-solid fa-volume-high"></i>
                    </button>
                </div>
            `;
            inner.appendChild(msgDiv);
            
            if (suggestions && suggestions.length > 0) {
                const chips = document.createElement('div');
                chips.className = 'suggestion-chips';
                chips.innerHTML = suggestions.map(s => `<button class="suggestion-chip" onclick="App.quickAsk('${s}')">${s}</button>`).join('');
                inner.appendChild(chips);
            }
        } else {
            const msgDiv = document.createElement('div');
            msgDiv.className = 'message-user';
            msgDiv.innerHTML = `
                <div class="message-user-bubble">${text}</div>
            `;
            inner.appendChild(msgDiv);
        }
        
        const scrollBox = document.getElementById('chat-messages');
        scrollBox.scrollTop = scrollBox.scrollHeight;
    }
};

window.App = App;
document.addEventListener('DOMContentLoaded', () => App.init());
