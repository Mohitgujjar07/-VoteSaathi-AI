/**
 * booth.js - Polling Booth Locator v2 with 2-Step Flow
 */

const BoothModule = {
    initialized: false,
    statesData: {},

    init(statesData) {
        if (this.initialized && statesData) {
            this.statesData = statesData;
            this.populateStates();
            return;
        }
        
        if (statesData) this.statesData = statesData;
        
        this.step1 = document.getElementById('booth-step-1');
        this.step2 = document.getElementById('booth-step-2');
        this.stateSearch = document.getElementById('booth-state-search');
        this.stateSelect = document.getElementById('booth-state');
        this.districtSelect = document.getElementById('booth-district');
        this.results = document.getElementById('booth-results');

        if (!this.stateSearch || this.initialized) return;

        this.populateStates();

        this.stateSearch.addEventListener('input', () => this.filterStates());
        this.stateSelect.addEventListener('change', () => this.handleStateChange());
        
        const nextBtn = document.getElementById('booth-next-btn');
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                if (this.stateSelect.value && this.districtSelect.value) {
                    this.step1.classList.add('hidden');
                    this.step2.classList.remove('hidden');
                    this.step2.style.animation = 'viewEnter 400ms ease-out';
                } else {
                    if (typeof App !== 'undefined' && App.showToast) {
                        App.showToast("Please select state and district", "warning");
                    }
                }
            });
        }

        const backBtn = document.getElementById('booth-back-btn');
        if (backBtn) {
            backBtn.addEventListener('click', () => {
                this.step2.classList.add('hidden');
                this.step1.classList.remove('hidden');
            });
        }

        const findBtn = document.getElementById('booth-find-btn');
        if (findBtn) {
            findBtn.addEventListener('click', () => this.findBooth());
        }

        this.initialized = true;
    },

    populateStates() {
        const sortedStates = Object.keys(this.statesData).sort();
        this.stateSelect.innerHTML = '<option value="">Select State / UT</option>' + 
            sortedStates.map(s => `<option value="${s}">${s}</option>`).join('');
    },

    filterStates() {
        const query = this.stateSearch.value.toLowerCase();
        const sortedStates = Object.keys(this.statesData).sort();
        const filtered = sortedStates.filter(s => s.toLowerCase().includes(query));
        
        this.stateSelect.innerHTML = '<option value="">Select State / UT</option>' + 
            filtered.map(s => `<option value="${s}">${s}</option>`).join('');
            
        if (filtered.length === 1) {
            this.stateSelect.value = filtered[0];
            this.handleStateChange();
        }
    },

    handleStateChange() {
        const state = this.stateSelect.value;
        console.log("BoothModule: State changed to", state);
        
        if (state && this.statesData && this.statesData[state]) {
            const districts = this.statesData[state];
            console.log("BoothModule: Found districts", districts.length);
            
            this.districtSelect.disabled = false;
            this.districtSelect.innerHTML = '<option value="">Select District</option>' + 
                districts.sort().map(d => `<option value="${d}">${d}</option>`).join('');
        } else {
            console.log("BoothModule: No districts found for state", state);
            this.districtSelect.disabled = true;
            this.districtSelect.innerHTML = '<option value="">Select State First</option>';
        }
    },

    async findBooth() {
        const state = this.stateSelect.value;
        const district = this.districtSelect.value;
        const epic = document.getElementById('booth-epic').value;

        this.results.classList.remove('hidden');
        this.results.innerHTML = '<div class="skeleton" style="height: 200px; width: 100%;"></div>';
        this.results.scrollIntoView({ behavior: 'smooth' });

        // Note: Using a public ECI search link since we can't embed the private key maps easily
        const mapUrl = `https://www.google.com/maps/embed/v1/place?key=REPLACED_BY_BACKEND&q=${district},${state},India`;

        this.results.innerHTML = `
            <div class="vs-card vs-card-accent booth-result-card" style="padding: 24px;">
                <h3 style="margin-bottom: 12px; color: var(--text-primary);">Booth Search Area</h3>
                <p style="font-size: 14px; margin-bottom: 16px; color: var(--text-secondary);">District: <strong style="color: var(--saffron);">${district}</strong>, State: <strong style="color: var(--saffron);">${state}</strong></p>
                
                <div style="border-radius: var(--radius-lg); overflow: hidden; box-shadow: var(--shadow-lg); height: 250px; margin-bottom: 20px; border: 1px solid var(--border-default);">
                    <iframe width="100%" height="100%" frameborder="0" style="border:0" 
                        src="https://www.google.com/maps?q=${district},${state},India&output=embed" allowfullscreen></iframe>
                </div>
                
                <div class="vs-card" style="padding: 16px; background: var(--bg-elevated); margin-bottom: 20px; border-color: var(--border-subtle);">
                    <h4 style="font-size: 14px; margin-bottom: 12px; color: var(--text-primary);"><i class="fa-solid fa-circle-info" style="color: var(--saffron);"></i> What to bring:</h4>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                        <div style="display: flex; align-items: center; gap: 8px; font-size: 12px; color: var(--text-secondary);">
                            <span>🪪</span> <span>Voter ID Card</span>
                        </div>
                        <div style="display: flex; align-items: center; gap: 8px; font-size: 12px; color: var(--text-secondary);">
                            <span>📄</span> <span>Aadhaar / ID</span>
                        </div>
                        <div style="display: flex; align-items: center; gap: 8px; font-size: 12px; color: var(--text-secondary);">
                            <span>📝</span> <span>Voter Slip</span>
                        </div>
                        <div style="display: flex; align-items: center; gap: 8px; font-size: 12px; color: var(--text-secondary);">
                            <span>💧</span> <span>Water Bottle</span>
                        </div>
                    </div>
                </div>

                <div style="display: flex; flex-direction: column; gap: 12px;">
                    <a href="https://electoralsearch.eci.gov.in/" target="_blank" class="btn-primary" style="text-decoration: none; text-align: center;">Find Specific Booth on ECI Website →</a>
                    <a href="https://www.google.com/maps/search/polling+station+near+${district}+${state}" target="_blank" class="btn-secondary" style="text-decoration: none; text-align: center;">Open in Google Maps</a>
                </div>
            </div>
        `;
    }
};

window.BoothModule = BoothModule;
