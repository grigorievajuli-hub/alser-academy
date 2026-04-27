document.addEventListener('DOMContentLoaded', () => {
    // State
    let currentUser = null;
    let apiKey = localStorage.getItem('openai_key') || '';

    // DOM Elements
    const views = document.querySelectorAll('.view');
    const navLinks = document.querySelectorAll('.nav-links a');
    const sidebar = document.getElementById('sidebar');
    const loginForm = document.getElementById('login-form');
    const logoutBtn = document.getElementById('logout-btn');
    const navHr = document.getElementById('nav-hr');
    const userNameDisplay = document.getElementById('user-name');
    const userAvatarDisplay = document.getElementById('user-avatar');
    
    // Auth Logic
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value.trim().toLowerCase();
        
        // Mock Auth
        if (email === 'hr') {
            currentUser = { name: 'HR Директор', role: 'hr', id: 'hr1' };
        } else {
            currentUser = { name: email || 'Студент', role: 'student', id: 'stu1' };
        }
        
        // Update UI
        userNameDisplay.textContent = currentUser.name;
        userAvatarDisplay.textContent = currentUser.name.charAt(0).toUpperCase();
        sidebar.classList.remove('hidden');
        
        if (currentUser.role === 'hr') {
            navHr.classList.remove('hidden');
        } else {
            navHr.classList.add('hidden');
        }

        // Show setup view if no API key
        if (!apiKey) {
            switchView('setup');
        } else {
            switchView('dashboard');
            renderDashboard();
        }
    });

    logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        currentUser = null;
        sidebar.classList.add('hidden');
        switchView('auth');
    });

    // Setup Logic
    document.getElementById('save-setup-btn').addEventListener('click', () => {
        const key = document.getElementById('openai-key').value.trim();
        if (key) {
            localStorage.setItem('openai_key', key);
            apiKey = key;
        }
        switchView('dashboard');
        renderDashboard();
    });

    // Navigation Logic
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = e.currentTarget.getAttribute('data-page');
            
            navLinks.forEach(l => l.classList.remove('active'));
            e.currentTarget.classList.add('active');

            if (page === 'dashboard') {
                switchView('dashboard');
                renderDashboard();
            } else if (page === 'comparison') {
                switchView('comparison');
                renderComparison();
            } else if (page === 'hr-dashboard') {
                switchView('hr-dashboard');
                renderHRDashboard();
            } else if (appData.content[page]) {
                switchView('content');
                renderContent(page);
            }
        });
    });

    function switchView(viewId) {
        views.forEach(v => v.classList.add('hidden'));
        document.getElementById(`view-${viewId}`).classList.remove('hidden');
    }

    // Render Logic
    function renderDashboard() {
        const grid = document.querySelector('.dashboard-grid');
        grid.innerHTML = '';
        
        Object.keys(appData.content).forEach(key => {
            const data = appData.content[key];
            const progress = currentUser.role === 'hr' ? 100 : (localStorage.getItem(`progress_${key}`) || 0);
            
            const card = document.createElement('div');
            card.className = 'module-card';
            card.innerHTML = `
                <h3>${data.icon} ${data.title}</h3>
                <p>${data.subtitle}</p>
                <div class="progress-container">
                    <div class="progress-bar-inner" style="width: 0%"></div>
                </div>
                <span>Прогрес: ${progress}%</span>
            `;
            
            // Animation for progress bar
            setTimeout(() => {
                card.querySelector('.progress-bar-inner').style.width = `${progress}%`;
            }, 100);

            card.addEventListener('click', () => {
                document.querySelector(`.nav-links a[data-page="${key}"]`).click();
            });
            
            grid.appendChild(card);
        });
    }

    function renderContent(pageKey) {
        const data = appData.content[pageKey];
        document.getElementById('content-title').innerHTML = `${data.icon} ${data.title}`;
        document.getElementById('content-subtitle').textContent = data.subtitle;
        document.getElementById('content-body').innerHTML = data.body;
        
        const quizBtn = document.getElementById('start-quiz-btn');
        quizBtn.onclick = () => window.startQuiz(pageKey);
    }

    function renderComparison() {
        const tbody = document.getElementById('comparison-tbody');
        tbody.innerHTML = '';
        appData.comparison.forEach(item => {
            tbody.innerHTML += `
                <tr>
                    <td><strong>${item.name}</strong></td>
                    <td>${item.light}</td>
                    <td>${item.price}</td>
                    <td>${item.time}</td>
                    <td>${item.rec}</td>
                </tr>
            `;
        });
    }

    function renderHRDashboard() {
        const tbody = document.getElementById('hr-tbody');
        tbody.innerHTML = '';
        appData.hrMockData.forEach(user => {
            let statusBadge = '';
            if(user.status === 'completed') statusBadge = '<span class="status-badge status-completed">Завершено</span>';
            else if(user.status === 'progress') statusBadge = '<span class="status-badge status-progress">В процесі</span>';
            else statusBadge = '<span class="status-badge status-pending">Не почато</span>';

            tbody.innerHTML += `
                <tr>
                    <td><strong>${user.name}</strong></td>
                    <td>${user.blinds}%</td>
                    <td>${user.curtains}%</td>
                    <td>${user.cleaning}%</td>
                    <td>${statusBadge}</td>
                </tr>
            `;
        });
    }

    // Catalog Modal Logic
    const catalogModal = document.getElementById('catalog-modal');
    const closeCatalogBtn = document.getElementById('close-catalog');

    window.openCatalog = function(title, key) {
        const catalog = appData.catalogs[key];
        if (!catalog) return;

        document.getElementById('catalog-title').textContent = catalog.title;
        document.getElementById('catalog-desc').textContent = catalog.desc;
        document.getElementById('catalog-sizes').textContent = catalog.sizes;
        
        // Populate detailed description and features
        const detailedDescEl = document.getElementById('catalog-detailed-desc');
        const featuresEl = document.getElementById('catalog-features');
        
        if (catalog.detailedDesc) {
            detailedDescEl.textContent = catalog.detailedDesc;
            detailedDescEl.parentElement.style.display = 'block';
        } else {
            detailedDescEl.parentElement.style.display = 'none';
        }
        
        featuresEl.innerHTML = '';
        if (catalog.features && catalog.features.length > 0) {
            catalog.features.forEach(feature => {
                const li = document.createElement('li');
                li.textContent = feature;
                featuresEl.appendChild(li);
            });
        }
        
        const schemasList = document.getElementById('catalog-schemas');
        schemasList.innerHTML = '';
        catalog.schemas.forEach(schema => {
            const li = document.createElement('li');
            li.innerHTML = `<a href="schema.html?name=${encodeURIComponent(schema)}&product=${encodeURIComponent(catalog.title)}" target="_blank">${schema}</a>`;
            schemasList.appendChild(li);
        });

        catalogModal.classList.remove('hidden');
    };

    closeCatalogBtn.addEventListener('click', () => {
        catalogModal.classList.add('hidden');
    });

    catalogModal.addEventListener('click', (e) => {
        if (e.target === catalogModal) {
            catalogModal.classList.add('hidden');
        }
    });

    // Initialize
    if (currentUser) {
        sidebar.classList.remove('hidden');
        switchView('dashboard');
        renderDashboard();
    } else {
        switchView('auth');
    }
});
