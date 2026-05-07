/**
 * timeline.js - Interactive Election Timeline v2
 */

const TimelineModule = {
    selectedState: null,
    scheduleData: null,

    async init() {
        this.container = document.getElementById('timeline-content');
        this.tabsContainer = document.getElementById('timeline-state-tabs');
        
        await this.loadData();
    },

    async loadData() {
        try {
            const res = await fetch('/api/data');
            const data = await res.json();
            this.scheduleData = data.election_schedule;
            this.renderStateTabs();
            
            // Auto-select first upcoming state
            const firstState = this.scheduleData.upcoming_elections.find(e => e.status === 'upcoming');
            if (firstState) this.switchState(firstState.state);
        } catch (e) {
            console.error("Timeline data load error", e);
        }
    },

    renderStateTabs() {
        const states = this.scheduleData.upcoming_elections;
        this.tabsContainer.innerHTML = states.map(s => `
            <button class="chip ${this.selectedState === s.state ? 'active' : ''}" 
                onclick="TimelineModule.switchState('${s.state}')">
                ${s.state} ${s.year}
            </button>
        `).join('');
    },

    switchState(stateName) {
        this.selectedState = stateName;
        this.renderStateTabs();
        this.renderTimeline();
    },

    renderTimeline() {
        const election = this.scheduleData.upcoming_elections.find(e => e.state === this.selectedState);
        if (!election) return;

        let html = `
            <div class="timeline-header" style="text-align: center; margin-bottom: 32px;">
                <h2 style="font-size: 24px;">${election.state} ${election.election_type}</h2>
                <div class="vs-card vs-card-accent" style="display: inline-block; padding: 12px 24px; margin-top: 12px;">
                    <span style="font-size: 32px; font-weight: 800; color: var(--saffron);">
                        ${this.getDaysUntil(election.polling_date || election.estimated_month)}
                    </span>
                    <span style="display: block; font-size: 12px; color: var(--text-muted);">Days Until Polling</span>
                </div>
            </div>
            <div class="timeline-line"></div>
        `;

        // We use the 8 standard stages for the timeline visual
        const stages = [
            { name: "Election Notification", emoji: "🔔", status: election.status === 'completed' ? 'past' : 'upcoming' },
            { name: "Nomination Filing", emoji: "📋", status: election.status === 'completed' ? 'past' : 'upcoming' },
            { name: "Scrutiny", emoji: "🔍", status: election.status === 'completed' ? 'past' : 'upcoming' },
            { name: "Withdrawal", emoji: "↩️", status: election.status === 'completed' ? 'past' : 'upcoming' },
            { name: "Campaigning", emoji: "📢", status: election.status === 'completed' ? 'past' : 'upcoming' },
            { name: "Polling Day", emoji: "🗳️", status: election.status === 'completed' ? 'past' : (election.status === 'upcoming' ? 'active' : 'upcoming') },
            { name: "Counting", emoji: "📊", status: election.status === 'completed' ? 'past' : 'upcoming' },
            { name: "Results", emoji: "🏆", status: election.status === 'completed' ? 'past' : 'upcoming' }
        ];

        html += stages.map((stage, i) => `
            <div class="timeline-item ${stage.status}" style="animation-delay: ${i * 100}ms">
                <div class="timeline-node">${stage.emoji}</div>
                <div class="vs-card timeline-card" style="padding: 16px; cursor: pointer;" onclick="TimelineModule.showDetail('${stage.name}')">
                    <h3 style="font-size: 16px;">${stage.name}</h3>
                    <p style="font-size: 13px; color: var(--text-secondary);">${this.getStageDate(election, stage.name)}</p>
                    <button class="btn-secondary" style="margin-top: 8px; padding: 4px 12px; font-size: 11px;">Learn More</button>
                </div>
            </div>
        `).join('');

        this.container.innerHTML = html;
        
        // Trigger line animation
        setTimeout(() => {
            const line = document.querySelector('.timeline-line');
            if (line) line.style.height = '100%';
        }, 100);
    },

    getDaysUntil(dateStr) {
        if (!dateStr || dateStr.includes('April')) return 'TBA';
        const date = new Date(dateStr);
        const now = new Date();
        const diff = Math.ceil((date - now) / (1000 * 60 * 60 * 24));
        return diff > 0 ? diff : '0';
    },

    getStageDate(election, stage) {
        if (election.status === 'completed') {
            if (stage === 'Polling Day') return election.polling_date;
            if (stage === 'Results') return election.result_date;
            return "Completed";
        }
        if (stage === 'Polling Day') return election.polling_date || election.estimated_month;
        return "Upcoming";
    },

    showDetail(stage) {
        const modal = document.getElementById('timeline-modal');
        const overlay = document.getElementById('modal-overlay');
        
        modal.innerHTML = `
            <div class="drawer-header">
                <h3>${stage}</h3>
                <button onclick="TimelineModule.hideDetail()" class="header-icon-btn"><i class="fa-solid fa-xmark"></i></button>
            </div>
            <div class="drawer-content">
                <div class="vs-card vs-card-accent" style="padding: 20px;">
                    <p style="font-size: 14px; line-height: 1.6; color: var(--text-primary);">${this.getStageDescription(stage)}</p>
                </div>
                <div style="margin-top: 24px;">
                    <h4 style="margin-bottom: 12px; color: var(--saffron); font-size: 14px; font-weight: 700;">Steps to follow:</h4>
                    <ul style="padding-left: 20px; color: var(--text-secondary); display: flex; flex-direction: column; gap: 8px;">
                        ${this.getStageAction(stage).map(a => `<li style="font-size: 13px;">${a}</li>`).join('')}
                    </ul>
                </div>
            </div>
        `;
        
        modal.classList.remove('hidden');
        overlay.classList.remove('hidden');
        overlay.onclick = () => this.hideDetail();
    },

    hideDetail() {
        document.getElementById('timeline-modal').classList.add('hidden');
        document.getElementById('modal-overlay').classList.add('hidden');
    },

    getStageDescription(stage) {
        const desc = {
            "Election Notification": "The ECI announces the dates for polling and the Model Code of Conduct (MCC) comes into effect immediately.",
            "Polling Day": "Citizens cast their votes at their designated polling stations using EVMs and VVPATs.",
            "Results": "Votes are counted and the final winner is declared for each constituency."
        };
        return desc[stage] || "This is a critical phase in the democratic process mandated by the Election Commission of India.";
    },

    getStageAction(stage) {
        const actions = {
            "Election Notification": ["Check if your name is in the electoral roll", "Download Voter Helpline App"],
            "Polling Day": ["Carry an approved photo ID", "Reach the booth before closing time", "Ensure you see the VVPAT slip"],
            "Results": ["Watch the official ECI results portal", "Follow news updates on VoteSaathi"]
        };
        return actions[stage] || ["Stay updated with official notifications", "Spread awareness about the importance of voting"];
    }
};

window.TimelineModule = TimelineModule;
