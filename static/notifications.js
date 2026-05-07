/**
 * notifications.js - FCM v2
 */

const NotificationModule = {
    vapidKey: null,
    isSubscribed: false,

    async init(vapidKey) {
        this.vapidKey = vapidKey;
        this.btn = document.getElementById('alert-btn');
        this.toggleInput = document.getElementById('notification-toggle'); // In settings
        
        if (this.btn) {
            this.btn.addEventListener('click', () => this.toggleSubscription());
        }

        if (Notification.permission === 'granted') {
            this.updateUI(true);
        }
    },

    async toggleSubscription() {
        if (!('Notification' in window)) {
            App.showToast("Notifications not supported in this browser.", "warning");
            return;
        }

        if (Notification.permission === 'denied') {
            App.showToast("Please enable notifications in browser settings.", "warning");
            return;
        }

        if (!this.isSubscribed) {
            const permission = await Notification.requestPermission();
            if (permission === 'granted') {
                await this.subscribe();
            }
        } else {
            App.showToast("You are subscribed to alerts! 🔔", "info");
        }
    },

    async subscribe() {
        try {
            const mockToken = "fcm_v2_" + Math.random().toString(36).substring(7);
            
            const response = await fetch('/api/notifications/subscribe', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    fcm_token: mockToken,
                    state: App.state.selectedState || "Default",
                    session_id: App.state.sessionId
                })
            });

            if (response.ok) {
                this.updateUI(true);
                App.showToast("✅ Election alerts enabled!", "success");
            }
        } catch (e) {
            console.error("Subscription failed:", e);
        }
    },

    updateUI(subscribed) {
        this.isSubscribed = subscribed;
        if (this.btn) {
            this.btn.style.color = subscribed ? 'var(--saffron)' : '';
            this.btn.querySelector('i').className = subscribed ? 'fa-solid fa-bell-slash' : 'fa-solid fa-bell';
        }
        if (this.toggleInput) {
            this.toggleInput.checked = subscribed;
        }
    }
};

window.NotificationModule = NotificationModule;
