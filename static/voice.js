/**
 * voice.js - Web Speech API v2
 */

const VoiceModule = {
    recognition: null,
    synth: window.speechSynthesis,
    isListening: false,

    init() {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRecognition) {
            this.recognition = new SpeechRecognition();
            this.recognition.continuous = false;
            this.recognition.interimResults = false;
        }
    },

    startListening(language, onResult, onError) {
        if (!this.recognition) {
            if (onError) onError("Speech recognition not supported.");
            return;
        }

        const micBtn = document.getElementById('mic-btn');

        this.recognition.lang = language || 'en-IN';
        this.recognition.onresult = (event) => {
            const text = event.results[0][0].transcript;
            if (onResult) onResult(text);
            // If used from App
            const textarea = document.getElementById('chat-textarea');
            if (textarea) {
                textarea.value = text;
                textarea.dispatchEvent(new Event('input'));
            }
        };

        this.recognition.onerror = (event) => {
            console.error("Speech error:", event.error);
            if (onError) onError(event.error);
        };

        this.recognition.onend = () => {
            this.isListening = false;
            if (micBtn) micBtn.classList.remove('listening');
        };

        try {
            this.recognition.start();
            this.isListening = true;
            if (micBtn) micBtn.classList.add('listening');
        } catch (e) {
            console.error("Recognition start error:", e);
        }
    },

    stopListening() {
        if (this.recognition && this.isListening) {
            this.recognition.stop();
            this.isListening = false;
        }
    },

    speak(text, language) {
        this.stopSpeaking();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = language || 'en-IN';
        
        // Settings from App state
        utterance.rate = parseFloat(document.getElementById('voice-speed')?.value || 1.0);
        
        const voices = this.synth.getVoices();
        const voice = voices.find(v => v.lang.startsWith(language)) || voices[0];
        if (voice) utterance.voice = voice;

        this.synth.speak(utterance);
    },

    stopSpeaking() {
        if (this.synth.speaking) {
            this.synth.cancel();
        }
    },

    isVoiceSupported() {
        return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
    }
};

// Add ripple CSS for voice button
const style = document.createElement('style');
style.textContent = `
    @keyframes voiceRipple {
        0% { box-shadow: 0 0 0 0 rgba(249, 115, 22, 0.4); }
        70% { box-shadow: 0 0 0 15px rgba(249, 115, 22, 0); }
        100% { box-shadow: 0 0 0 0 rgba(249, 115, 22, 0); }
    }
    #mic-btn.listening {
        background: var(--saffron) !important;
        color: white !important;
        animation: voiceRipple 1.2s infinite !important;
        border-color: var(--saffron) !important;
    }
`;
document.head.appendChild(style);

VoiceModule.init();
window.VoiceModule = VoiceModule;
