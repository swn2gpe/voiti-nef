// =============================================
// View: NavView Ã¢â‚¬â€ Rendu navbar + hamburger mobile
// =============================================

class NavView {
    constructor(authModel) {
        this.authModel = authModel;
    }

    updateNavbar() {
        const session = this.authModel.getSession();
        const navLinks = document.querySelector('.nav-links');
        if (!navLinks) return;

        const existingAuth = navLinks.querySelector('.nav-auth');
        if (existingAuth) existingAuth.remove();

        const li = document.createElement('li');
        li.className = 'nav-auth';

        if (session) {
            li.innerHTML = `<a href="profil.html"><i class="fa-solid fa-user"></i> ${SecurityUtils.escapeHtml(session.firstName)}</a>`;
        } else {
            li.innerHTML = `<a href="connexion.html"><i class="fa-solid fa-right-to-bracket"></i> Connexion</a>`;
        }
        navLinks.appendChild(li);
    }

    initHamburger() {
        const nav = document.querySelector('.nav-container');
        const navLinks = document.querySelector('.nav-links');
        if (!nav || !navLinks || document.querySelector('.hamburger')) return;

        const hamburger = document.createElement('button');
        hamburger.className = 'hamburger';
        hamburger.setAttribute('aria-label', 'Menu');
        hamburger.innerHTML = '<span></span><span></span><span></span>';
        nav.appendChild(hamburger);

        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }
}

window.NavView = NavView;
