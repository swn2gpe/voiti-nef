// =============================================
// Model: SecurityUtils — Validation & Sanitization
// =============================================

const SecurityUtils = {

    escapeHtml(str) {
        if (typeof str !== 'string') return str;
        const map = {
            '&': '&amp;', '<': '&lt;', '>': '&gt;',
            '"': '&quot;', "'": '&#039;', '/': '&#x2F;'
        };
        return str.replace(/[&<>"'/]/g, char => map[char]);
    },

    clean(str) {
        if (typeof str !== 'string') return '';
        return str.replace(/<[^>]*>/g, '').trim();
    },

    isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).toLowerCase());
    },

    isValidPhone(phone) {
        return /^[\d\+\-\s\(\)]{6,20}$/.test(phone);
    },

    validatePassword(password) {
        const errors = [];
        if (password.length < 8) errors.push('Au moins 8 caractères');
        if (!/[A-Z]/.test(password)) errors.push('Au moins une majuscule');
        if (!/[a-z]/.test(password)) errors.push('Au moins une minuscule');
        if (!/[0-9]/.test(password)) errors.push('Au moins un chiffre');
        return errors;
    },

    cleanPhone(phone) {
        return phone.replace(/[^\d\+\-\s\(\)]/g, '').trim();
    },

    cleanPostal(postal) {
        return postal.replace(/[^\d\-\s]/g, '').trim().substring(0, 10);
    },

    rateLimit(action, max = 5, windowMs = 300000) {
        const key = `rate_${action}`;
        const now = Date.now();
        let attempts = JSON.parse(sessionStorage.getItem(key) || '[]');
        attempts = attempts.filter(t => (now - t) < windowMs);
        if (attempts.length >= max) return false;
        attempts.push(now);
        sessionStorage.setItem(key, JSON.stringify(attempts));
        return true;
    },

    createSafeTextElement(tag, text, className = '') {
        const el = document.createElement(tag);
        el.textContent = text;
        if (className) el.className = className;
        return el;
    }
};

window.SecurityUtils = SecurityUtils;
