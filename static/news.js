/**
 * news.js - Election News Tab Logic
 */

const NewsModule = {
    currentCategory: 'Elections',
    articles: [],

    async init() {
        this.container = document.getElementById('news-container');
        this.filterTabs = document.querySelectorAll('#news-categories .chip');
        
        this.filterTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const cat = tab.getAttribute('data-cat');
                this.switchCategory(cat);
            });
        });

        // Auto-refresh every 15 minutes if active
        setInterval(() => {
            if (App.state.currentView === 'news') {
                this.fetchNews(this.currentCategory);
            }
        }, 900000);
    },

    async switchCategory(category) {
        this.currentCategory = category;
        this.filterTabs.forEach(tab => {
            tab.classList.toggle('active', tab.getAttribute('data-cat') === category);
        });

        if (category === 'Saved') {
            this.renderBookmarks();
        } else {
            await this.fetchNews(category);
        }
    },

    async fetchNews(category) {
        this.renderSkeletons();
        try {
            const response = await fetch(`/api/news/?category=${encodeURIComponent(category)}`);
            const data = await response.json();
            this.articles = data.articles;
            this.renderArticles();
        } catch (e) {
            this.renderError();
        }
    },

    renderSkeletons() {
        this.container.innerHTML = Array(6).fill(0).map(() => `
            <div class="glass-card news-card skeleton" style="height: 180px;"></div>
        `).join('');
    },

    renderArticles() {
        if (this.articles.length === 0) {
            this.container.innerHTML = '<div class="glass-card" style="padding: 40px; grid-column: 1/-1; text-align: center;">No news articles found for this category.</div>';
            return;
        }

        this.container.innerHTML = this.articles.map((article, index) => `
            <div class="glass-card news-card" style="animation-delay: ${index * 60}ms">
                <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                    <span class="news-source">${article.source}</span>
                    <span style="font-size: 11px; color: var(--text-muted);">${this.timeAgo(article.published_at)}</span>
                </div>
                <h3 class="news-title">${article.title}</h3>
                <p style="font-size: 13px; color: var(--text-secondary); display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;">
                    ${article.description}
                </p>
                <div style="margin-top: auto; display: flex; justify-content: space-between; align-items: center;">
                    <a href="${article.url}" target="_blank" class="btn-primary" style="padding: 6px 16px; font-size: 12px; border-radius: var(--radius-full);">Read Full Article →</a>
                    <button class="icon-btn bookmark-btn ${this.isBookmarked(article.url) ? 'active' : ''}" 
                        onclick="NewsModule.toggleBookmark(${index})" 
                        aria-label="Bookmark article"
                        style="width: 32px; height: 32px; border: none; background: none;">
                        <i class="${this.isBookmarked(article.url) ? 'fa-solid' : 'fa-regular'} fa-bookmark"></i>
                    </button>
                </div>
            </div>
        `).join('');
    },

    renderError() {
        this.container.innerHTML = `
            <div class="glass-card" style="padding: 40px; grid-column: 1/-1; text-align: center;">
                <div style="font-size: 48px; margin-bottom: 16px;">📡</div>
                <h3>Couldn't load news right now</h3>
                <p style="color: var(--text-secondary); margin-bottom: 20px;">Please check your connection or try again later.</p>
                <button class="btn-primary" onclick="NewsModule.fetchNews('${this.currentCategory}')" style="margin: 0 auto;">Try Again</button>
            </div>
        `;
    },

    timeAgo(dateStr) {
        try {
            const date = new Date(dateStr);
            const now = new Date();
            const seconds = Math.floor((now - date) / 1000);
            
            if (seconds < 60) return 'Just now';
            const minutes = Math.floor(seconds / 60);
            if (minutes < 60) return `${minutes}m ago`;
            const hours = Math.floor(minutes / 60);
            if (hours < 24) return `${hours}h ago`;
            const days = Math.floor(hours / 24);
            if (days === 1) return 'Yesterday';
            if (days < 7) return `${days}d ago`;
            
            return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
        } catch (e) {
            return dateStr;
        }
    },

    isBookmarked(url) {
        const bookmarks = JSON.parse(localStorage.getItem('votesaathi_bookmarks') || '[]');
        return bookmarks.some(b => b.url === url);
    },

    toggleBookmark(index) {
        const article = this.articles[index];
        let bookmarks = JSON.parse(localStorage.getItem('votesaathi_bookmarks') || '[]');
        
        if (this.isBookmarked(article.url)) {
            bookmarks = bookmarks.filter(b => b.url !== article.url);
            App.showToast("Article removed from bookmarks", "info");
        } else {
            bookmarks.push(article);
            App.showToast("Article bookmarked!", "success");
        }
        
        localStorage.setItem('votesaathi_bookmarks', JSON.stringify(bookmarks));
        this.renderArticles();
    },

    renderBookmarks() {
        this.articles = JSON.parse(localStorage.getItem('votesaathi_bookmarks') || '[]');
        this.renderArticles();
    }
};

window.NewsModule = NewsModule;
