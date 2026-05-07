/**
 * checklist.js - Document Checklist v2 with Stepper
 */

const ChecklistModule = {
    initialized: false,
    currentStep: 1,

    init(statesData) {
        this.stepper = document.getElementById('checklist-stepper');
        this.results = document.getElementById('checklist-results');
        this.stateSelect = document.getElementById('check-state');
        
        if (!this.stepper) return;

        if (statesData) this.populateStates(statesData);

        if (this.initialized) return;

        // Step buttons
        this.stepper.querySelectorAll('.next-step').forEach(btn => {
            btn.addEventListener('click', () => this.nextStep());
        });

        const genBtn = document.getElementById('checklist-generate-btn');
        if (genBtn) genBtn.addEventListener('click', () => this.generate());

        this.initialized = true;
    },

    populateStates(statesData) {
        if (!this.stateSelect || !statesData) return;
        // Only populate if currently empty or only has the placeholder
        if (this.stateSelect.options.length <= 1) {
            console.log("ChecklistModule: Populating states...");
            const sortedStates = Object.keys(statesData).sort();
            this.stateSelect.innerHTML = '<option value="">Select State</option>' + 
                sortedStates.map(s => `<option value="${s}">${s}</option>`).join('');
        }
    },

    nextStep() {
        console.log("ChecklistModule: Moving from step", this.currentStep);
        const currentDiv = document.getElementById(`check-step-${this.currentStep}`);
        if (currentDiv) currentDiv.classList.add('hidden');
        
        this.currentStep++;
        
        const nextDiv = document.getElementById(`check-step-${this.currentStep}`);
        if (nextDiv) {
            nextDiv.classList.remove('hidden');
            nextDiv.style.animation = 'viewEnter 400ms ease-out';
        }

        // Update indicator
        const steps = this.stepper.querySelectorAll('.step-dot');
        if (steps[this.currentStep - 1]) {
            steps[this.currentStep - 1].classList.add('active');
        }
        if (steps[this.currentStep - 2]) {
            steps[this.currentStep - 2].classList.add('completed');
            steps[this.currentStep - 2].innerHTML = '✅';
        }
    },

    async generate() {
        const stateEl = document.getElementById('check-state');
        const voterTypeEl = document.getElementById('check-voter-type');
        const electionTypeEl = document.getElementById('check-election-type');

        if (!stateEl.value) {
            App.showToast("Please select a state", "warning");
            return;
        }

        const formData = {
            state: stateEl.value,
            voter_type: voterTypeEl.value,
            election_type: electionTypeEl.value
        };

        const btn = document.getElementById('checklist-generate-btn');
        btn.disabled = true;
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Generating...';

        try {
            const response = await fetch('/api/checklist/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            const data = await response.json();
            this.render(data, formData);
        } catch (e) {
            App.showToast("Failed to generate checklist.", "error");
        } finally {
            btn.disabled = false;
            btn.innerText = 'Generate Checklist';
        }
    },

    render(data, criteria) {
        this.stepper.classList.add('hidden');
        this.results.classList.remove('hidden');
        this.results.style.animation = 'viewEnter 500ms ease-out';

        // Group items
        const mustCarry = data.checklist.filter(i => i.required);
        const optional = data.checklist.filter(i => !i.required);

        let html = `
            <div class="vs-card vs-card-accent checklist-card-printable" id="printable-checklist" style="padding: 32px;">
                <div style="text-align: center; border-bottom: 2px solid var(--saffron); padding-bottom: 16px; margin-bottom: 24px;">
                    <h2 style="font-size: 24px; color: var(--text-primary);">My Voter Checklist 🇮🇳</h2>
                    <p style="color: var(--text-muted); font-size: 14px; font-weight: 600;">${criteria.state} | ${criteria.voter_type} | ${criteria.election_type}</p>
                </div>

                <div class="checklist-section">
                    <h4 style="color: var(--saffron); margin-bottom: 16px; display: flex; align-items: center; gap: 8px; font-weight: 700;">
                        <i class="fa-solid fa-circle-exclamation"></i> MUST CARRY
                    </h4>
                    <div style="display: flex; flex-direction: column; gap: 8px;">
                        ${this.renderItems(mustCarry)}
                    </div>
                </div>

                <div class="checklist-section" style="margin-top: 32px;">
                    <h4 style="color: var(--text-primary); margin-bottom: 16px; display: flex; align-items: center; gap: 8px; font-weight: 700;">
                        <i class="fa-solid fa-circle-plus"></i> OPTIONAL / SUPPORTING
                    </h4>
                    <div style="display: flex; flex-direction: column; gap: 8px;">
                        ${this.renderItems(optional)}
                    </div>
                </div>

                <div class="vs-card" style="margin-top: 32px; padding: 20px; background: var(--bg-elevated); border-color: var(--border-subtle);">
                    <h4 style="margin-bottom: 12px; font-size: 14px; color: var(--text-primary);">Important Reminders:</h4>
                    <ul style="font-size: 13px; padding-left: 20px; color: var(--text-secondary); display: flex; flex-direction: column; gap: 6px;">
                        ${data.important_reminders.map(r => `<li>${r}</li>`).join('')}
                    </ul>
                </div>

                <div style="margin-top: 24px; padding: 16px; border-left: 4px solid var(--gold); background: var(--gold-dim); font-size: 13px; color: var(--text-primary); border-radius: 0 var(--radius-md) var(--radius-md) 0;">
                    <strong>State Note:</strong> ${data.state_notes}
                </div>
                
                <p style="text-align: center; margin-top: 40px; font-size: 11px; color: var(--text-muted);" class="print-only">
                    Generated by VoteSaathi AI — Your Trusted Election Companion
                </p>
            </div>
            
            <div style="display: flex; gap: 12px; margin-top: 24px;">
                <button class="btn-primary" onclick="window.print()" style="flex: 1;"><i class="fa-solid fa-print"></i> Print / Save PDF</button>
                <button class="btn-secondary" onclick="ChecklistModule.reset()" style="flex: 1;">Create New</button>
            </div>
        `;
        this.results.innerHTML = html;
    },

    renderItems(items) {
        if (items.length === 0) return '<p style="color: var(--text-muted); font-size: 13px; font-style: italic;">No items in this category.</p>';
        return items.map(item => `
            <div class="checklist-item" style="display: flex; gap: 12px; padding: 14px; background: var(--bg-card); border: 1px solid var(--border-subtle); border-radius: var(--radius-md);">
                <input type="checkbox" style="width: 18px; height: 18px; cursor: pointer; accent-color: var(--saffron); margin-top: 2px;">
                <div style="flex: 1;">
                    <div style="display: flex; align-items: center; gap: 8px;">
                        <span style="font-size: 18px;">${item.icon}</span>
                        <strong style="font-size: 14px; color: var(--text-primary);">${item.item}</strong>
                    </div>
                    <p style="font-size: 12px; color: var(--text-secondary); margin-top: 4px; line-height: 1.4;">${item.note}</p>
                </div>
            </div>
        `).join('');
    },

    reset() {
        this.currentStep = 1;
        this.stepper.classList.remove('hidden');
        this.results.classList.add('hidden');
        
        this.stepper.querySelectorAll('[id^="check-step-"]').forEach(d => d.classList.add('hidden'));
        document.getElementById('check-step-1').classList.remove('hidden');
        
        const steps = this.stepper.querySelectorAll('.step-dot');
        steps.forEach((s, i) => {
            s.classList.remove('active', 'completed');
            s.innerHTML = ''; // Clear checkmarks
        });
        if (steps[0]) steps[0].classList.add('active');
    }
};

window.ChecklistModule = ChecklistModule;
