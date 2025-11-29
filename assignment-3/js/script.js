// === STATE MANAGEMENT ===
const AppState = {
    theme: 'light',
    selectedFilter: 'all',
    visitStartTime: Date.now(),
    weatherData: null,
    githubRepos: [],
    isLoading: false,
    isLoggedIn: false,
    userName: '',
    projectsVisible: true,
    skillsVisible: true,

    setState(key, value) {
        this[key] = value;
        this.notifyListeners(key, value);
    },

    listeners: {},

    subscribe(key, callback) {
        if (!this.listeners[key]) this.listeners[key] = [];
        this.listeners[key].push(callback);
    },

    notifyListeners(key, value) {
        if (this.listeners[key]) {
            this.listeners[key].forEach(callback => callback(value));
        }
    }
};

// === THEME TOGGLE ===
const btn = document.getElementById("themeToggle");
const icon = document.querySelector(".toggle-icon");

const saved = sessionStorage.getItem('theme');
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
const startDark = saved ? saved === "dark" : prefersDark;

document.body.classList.toggle("dark", startDark);
AppState.setState('theme', startDark ? 'dark' : 'light');
if (icon) icon.textContent = startDark ? '☀️' : '🌙';

btn?.addEventListener('click', () => {
    const isDark = !document.body.classList.contains('dark');
    document.body.classList.toggle('dark', isDark);
    sessionStorage.setItem('theme', isDark ? 'dark' : 'light');
    AppState.setState('theme', isDark ? 'dark' : 'light');
    if (icon) icon.textContent = isDark ? '☀️' : '🌙';
});

// === DYNAMIC GREETING WITH NAME MEMORY ===
function updateGreeting() {
    const greetingElement = document.getElementById('greeting');
    if (!greetingElement) return;

    // Load saved name from sessionStorage
    const savedName = sessionStorage.getItem('userName');
    if (savedName) {
        AppState.setState('userName', savedName);
    }

    const hour = new Date().getHours();
    let greeting;

    if (hour < 12) {
        greeting = "Good morning";
    } else if (hour < 18) {
        greeting = "Good afternoon";
    } else {
        greeting = "Good evening";
    }

    // Personalize if name is saved
    if (AppState.userName) {
        greetingElement.textContent = `${greeting}, ${AppState.userName}!`;
    } else {
        greetingElement.textContent = `${greeting}!`;
    }
}

// === NAME INPUT MODAL ===
function initializeNamePrompt() {
    const savedName = sessionStorage.getItem('userName');

    // Only show if no name saved and not logged in
    if (!savedName && !AppState.isLoggedIn) {
        setTimeout(() => {
            const name = prompt("Welcome! What's your name? (Optional - we'll remember it for this session)");
            if (name && name.trim()) {
                AppState.setState('userName', name.trim());
                sessionStorage.setItem('userName', name.trim());
                updateGreeting();
            }
        }, 2000); // Show after 2 seconds
    }
}

// === LOGIN/LOGOUT SIMULATION ===
function initializeAuthSystem() {
    const authContainer = document.createElement('div');
    authContainer.id = 'authWidget';
    authContainer.className = 'auth-widget';

    // Check if previously logged in
    const savedAuth = sessionStorage.getItem('isLoggedIn');
    const savedName = sessionStorage.getItem('userName');

    if (savedAuth === 'true' && savedName) {
        AppState.setState('isLoggedIn', true);
        AppState.setState('userName', savedName);
    }

    updateAuthWidget();

    // Add to header
    const nav = document.querySelector('.nav-links');
    if (nav) {
        nav.appendChild(authContainer);
    }
}

function updateAuthWidget() {
    const authWidget = document.getElementById('authWidget');
    if (!authWidget) return;

    if (AppState.isLoggedIn) {
        authWidget.innerHTML = `
            <div class="auth-status logged-in">
                <span class="auth-icon">👤</span>
                <span class="auth-name">${AppState.userName}</span>
                <button class="btn small ghost" onclick="handleLogout()">Logout</button>
            </div>
        `;
    } else {
        authWidget.innerHTML = `
            <button class="btn small primary" onclick="handleLogin()">Login</button>
        `;
    }
}

function handleLogin() {
    const name = prompt("Enter your name to login:");
    if (name && name.trim()) {
        AppState.setState('isLoggedIn', true);
        AppState.setState('userName', name.trim());
        sessionStorage.setItem('isLoggedIn', 'true');
        sessionStorage.setItem('userName', name.trim());
        updateAuthWidget();
        updateGreeting();
        showNotification(`Welcome back, ${name.trim()}! 🎉`);
    }
}

function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        AppState.setState('isLoggedIn', false);
        AppState.setState('userName', '');
        sessionStorage.removeItem('isLoggedIn');
        sessionStorage.removeItem('userName');
        updateAuthWidget();
        updateGreeting();
        showNotification('You have been logged out. See you soon! 👋');
    }
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateY(0)';
    }, 10);

    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateY(-20px)';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// === SHOW/HIDE SECTIONS TOGGLE ===
function initializeSectionToggles() {
    // Add toggle button to Projects section only
    const projectsHead = document.querySelector('#projects .section-head');
    if (projectsHead) {
        const toggleBtn = document.createElement('button');
        toggleBtn.className = 'btn small ghost toggle-section-btn';
        toggleBtn.id = 'toggleProjectsBtn';
        toggleBtn.innerHTML = '👁️ Hide Projects';
        toggleBtn.onclick = () => toggleSection('projects');
        projectsHead.appendChild(toggleBtn);
    }
}

function toggleSection(sectionName) {
    if (sectionName !== 'projects') return;

    const section = document.getElementById('projects');
    if (!section) return;

    const projectsGrid = section.querySelector('.grid.projects');
    const filterControls = section.querySelector('.filter-controls');
    const emptyState = section.querySelector('#projectsEmptyState');
    const toggleBtn = document.getElementById('toggleProjectsBtn');

    if (!projectsGrid || !toggleBtn) return;

    AppState.projectsVisible = !AppState.projectsVisible;

    if (AppState.projectsVisible) {
        // Show projects
        projectsGrid.style.display = 'grid';
        if (filterControls) filterControls.style.display = 'flex';
        if (emptyState) emptyState.style.display = 'none';
        toggleBtn.innerHTML = '👁️ Hide Projects';
    } else {
        // Hide projects
        projectsGrid.style.display = 'none';
        if (filterControls) filterControls.style.display = 'none';
        if (emptyState) emptyState.style.display = 'none';
        toggleBtn.innerHTML = '👁️ Show Projects';
    }
}
function initializeTimeTracker() {
    const trackerElement = document.createElement('div');
    trackerElement.id = 'timeTracker';
    trackerElement.className = 'time-tracker-fixed';
    trackerElement.innerHTML = '<small>⏱️ Time on site: <span id="timeDisplay">0s</span></small>';

    document.body.appendChild(trackerElement);

    setInterval(() => {
        const elapsed = Math.floor((Date.now() - AppState.visitStartTime) / 1000);
        const display = document.getElementById('timeDisplay');
        if (display) {
            if (elapsed < 60) {
                display.textContent = `${elapsed}s`;
            } else if (elapsed < 3600) {
                const minutes = Math.floor(elapsed / 60);
                const seconds = elapsed % 60;
                display.textContent = `${minutes}m ${seconds}s`;
            } else {
                const hours = Math.floor(elapsed / 3600);
                const minutes = Math.floor((elapsed % 3600) / 60);
                display.textContent = `${hours}h ${minutes}m`;
            }
        }
    }, 1000);
}

// === API INTEGRATION: GITHUB REPOS ===
async function fetchGitHubRepos(username = 'aleenalghamdi') {
    const apiSection = document.getElementById('apiSection');
    if (!apiSection) return;

    const repoContainer = document.getElementById('githubRepos');
    if (!repoContainer) return;

    AppState.setState('isLoading', true);
    repoContainer.innerHTML = '<div class="loading-spinner"><div class="spinner"></div> Loading repositories...</div>';

    try {
        const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`);

        if (!response.ok) {
            throw new Error(`GitHub API returned ${response.status}`);
        }

        const repos = await response.json();
        AppState.setState('githubRepos', repos);

        if (repos.length === 0) {
            repoContainer.innerHTML = '<p class="empty-message">No repositories found.</p>';
            return;
        }

        repoContainer.innerHTML = repos.map(repo => `
            <div class="api-card repo-card">
                <div class="repo-header">
                    <h4>${repo.name}</h4>
                    <span class="repo-visibility">${repo.private ? '🔒 Private' : '📖 Public'}</span>
                </div>
                <p class="repo-description">${repo.description || 'No description provided'}</p>
                <div class="repo-stats">
                    <span>⭐ ${repo.stargazers_count}</span>
                    <span>🍴 ${repo.forks_count}</span>
                    ${repo.language ? `<span class="repo-language">${repo.language}</span>` : ''}
                </div>
                <div class="repo-footer">
                    <small>Updated: ${new Date(repo.updated_at).toLocaleDateString()}</small>
                    <a href="${repo.html_url}" target="_blank" rel="noopener" class="btn small">View →</a>
                </div>
            </div>
        `).join('');

    } catch (error) {
        console.error('GitHub API Error:', error);
        repoContainer.innerHTML = `
            <div class="error-message">
                <p>⚠️ Unable to load GitHub repositories</p>
                <small>${error.message}</small>
                <button class="btn small" onclick="fetchGitHubRepos()">Retry</button>
            </div>
        `;
    } finally {
        AppState.setState('isLoading', false);
    }
}

// === API INTEGRATION: INSPIRATIONAL QUOTES ===
async function fetchQuote() {
    const quoteContainer = document.getElementById('quoteWidget');
    if (!quoteContainer) return;

    quoteContainer.innerHTML = '<div class="loading-spinner"><div class="spinner"></div> Loading quote...</div>';

    try {
        // Try primary API
        let response = await fetch('https://api.quotable.io/random');

        if (!response.ok) {
            // Fallback to alternative API
            response = await fetch('https://zenquotes.io/api/random');
        }

        const data = await response.json();

        // Handle different API response formats
        let quote, author;
        if (Array.isArray(data)) {
            // ZenQuotes format
            quote = data[0].q;
            author = data[0].a;
        } else {
            // Quotable format
            quote = data.content;
            author = data.author;
        }

        quoteContainer.innerHTML = `
            <div class="quote-card">
                <div class="quote-icon">💭</div>
                <blockquote class="quote-text">"${quote}"</blockquote>
                <p class="quote-author">— ${author}</p>
            </div>
        `;

    } catch (error) {
        console.error('Quote API Error:', error);
        // Show fallback quote instead of error
        const fallbackQuotes = [
            { quote: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
            { quote: "Innovation distinguishes between a leader and a follower.", author: "Steve Jobs" },
            { quote: "Stay hungry, stay foolish.", author: "Steve Jobs" },
            { quote: "Code is like humor. When you have to explain it, it's bad.", author: "Cory House" },
            { quote: "First, solve the problem. Then, write the code.", author: "John Johnson" },
            { quote: "Make it work, make it right, make it fast.", author: "Kent Beck" },
            { quote: "The best error message is the one that never shows up.", author: "Thomas Fuchs" },
            { quote: "Simplicity is the soul of efficiency.", author: "Austin Freeman" }
        ];
        const random = fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)];

        quoteContainer.innerHTML = `
            <div class="quote-card">
                <div class="quote-icon">💭</div>
                <blockquote class="quote-text">"${random.quote}"</blockquote>
                <p class="quote-author">— ${random.author}</p>
                <small style="color: var(--muted); display: block; margin-top: 8px;">Offline quote</small>
            </div>
        `;
    }
}

// === API INTEGRATION: RANDOM IMAGES ===
async function fetchInspirationalImage() {
    const imageContainer = document.getElementById('unsplashWidget');
    if (!imageContainer) return;

    imageContainer.innerHTML = '<div class="loading-spinner"><div class="spinner"></div> Loading image...</div>';

    try {
        // Using Picsum Photos (reliable alternative to Unsplash Source)
        const imageId = Math.floor(Math.random() * 1000);
        const imageUrl = `https://picsum.photos/800/600?random=${imageId}`;

        // Create image element and wait for it to load
        const img = new Image();
        img.onload = function() {
            const topics = ['Nature', 'Technology', 'Workspace', 'Minimal', 'Abstract', 'Architecture'];
            const randomTopic = topics[Math.floor(Math.random() * topics.length)];

            imageContainer.innerHTML = `
                <div class="image-card">
                    <img src="${imageUrl}" alt="Inspirational image" loading="lazy" />
                    <div class="image-overlay">
                        <p class="image-topic">${randomTopic} Photography</p>
                        <button class="btn small" onclick="fetchInspirationalImage()">New Image</button>
                    </div>
                </div>
            `;
        };
        img.onerror = function() {
            throw new Error('Image failed to load');
        };
        img.src = imageUrl;

    } catch (error) {
        console.error('Image API Error:', error);
        // Show placeholder with gradient instead
        const gradients = [
            'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
            'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
            'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
        ];
        const randomGradient = gradients[Math.floor(Math.random() * gradients.length)];

        imageContainer.innerHTML = `
            <div class="image-card">
                <div style="width: 100%; height: 100%; background: ${randomGradient}; display: flex; align-items: center; justify-content: center; color: white; font-size: 2rem;">
                    🎨
                </div>
                <div class="image-overlay" style="opacity: 1;">
                    <p class="image-topic">Gradient Art</p>
                    <button class="btn small" onclick="fetchInspirationalImage()">New Image</button>
                </div>
            </div>
        `;
    }
}
async function fetchWeather() {
    const weatherContainer = document.getElementById('weatherWidget');
    if (!weatherContainer) return;

    weatherContainer.innerHTML = '<div class="loading-spinner"><div class="spinner"></div> Loading weather...</div>';

    try {
        // Using Open-Meteo API (no API key required)
        // Dhahran/KFUPM coordinates: 26.3089° N, 50.1444° E
        const response = await fetch(
            'https://api.open-meteo.com/v1/forecast?latitude=26.3089&longitude=50.1444&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto'
        );

        if (!response.ok) throw new Error('Weather API unavailable');

        const data = await response.json();
        AppState.setState('weatherData', data);

        const weatherCode = data.current.weather_code;
        const weatherEmoji = getWeatherEmoji(weatherCode);
        const weatherDesc = getWeatherDescription(weatherCode);

        weatherContainer.innerHTML = `
            <div class="weather-card">
                <div class="weather-icon">${weatherEmoji}</div>
                <div class="weather-info">
                    <h4>Dhahran Weather</h4>
                    <div class="weather-temp">${Math.round(data.current.temperature_2m)}°C</div>
                    <p class="weather-desc">${weatherDesc}</p>
                    <div class="weather-details">
                        <span>💧 ${data.current.relative_humidity_2m}%</span>
                        <span>💨 ${Math.round(data.current.wind_speed_10m)} km/h</span>
                    </div>
                </div>
            </div>
        `;

    } catch (error) {
        console.error('Weather API Error:', error);
        weatherContainer.innerHTML = `
            <div class="error-message">
                <p>⚠️ Weather data unavailable</p>
                <button class="btn small" onclick="fetchWeather()">Retry</button>
            </div>
        `;
    }
}

function getWeatherEmoji(code) {
    const weatherEmojis = {
        0: '☀️', 1: '🌤️', 2: '⛅', 3: '☁️',
        45: '🌫️', 48: '🌫️',
        51: '🌦️', 53: '🌦️', 55: '🌧️',
        61: '🌧️', 63: '🌧️', 65: '🌧️',
        71: '🌨️', 73: '🌨️', 75: '🌨️',
        77: '❄️', 80: '🌦️', 81: '🌧️', 82: '⛈️',
        85: '🌨️', 86: '🌨️',
        95: '⛈️', 96: '⛈️', 99: '⛈️'
    };
    return weatherEmojis[code] || '🌡️';
}

function getWeatherDescription(code) {
    const descriptions = {
        0: 'Clear sky', 1: 'Mainly clear', 2: 'Partly cloudy', 3: 'Overcast',
        45: 'Foggy', 48: 'Foggy',
        51: 'Light drizzle', 53: 'Moderate drizzle', 55: 'Dense drizzle',
        61: 'Slight rain', 63: 'Moderate rain', 65: 'Heavy rain',
        71: 'Slight snow', 73: 'Moderate snow', 75: 'Heavy snow',
        77: 'Snow grains', 80: 'Slight rain showers', 81: 'Moderate showers', 82: 'Violent showers',
        85: 'Slight snow showers', 86: 'Heavy snow showers',
        95: 'Thunderstorm', 96: 'Thunderstorm with hail', 99: 'Thunderstorm with heavy hail'
    };
    return descriptions[code] || 'Unknown';
}

// === COMPLEX LOGIC: ADVANCED PROJECT FILTERING & SORTING ===
function initializeProjectFilters() {
    const projects = document.querySelectorAll('.grid.projects .card');
    const filterContainer = document.querySelector('.section-head');

    const filterHTML = `
        <div class="filter-controls">
            <div class="project-filters">
                <button class="filter-btn active" data-filter="all">All Projects</button>
                <button class="filter-btn" data-filter="design">Design</button>
                <button class="filter-btn" data-filter="development">Development</button>
            </div>
            <div class="sort-controls">
                <label for="sortSelect">Sort by:</label>
                <select id="sortSelect" class="sort-select">
                    <option value="default">Default Order</option>
                    <option value="name-asc">Name (A-Z)</option>
                    <option value="name-desc">Name (Z-A)</option>
                    <option value="category">Category</option>
                </select>
            </div>
        </div>
    `;

    const desc = document.querySelector('.section-desc');
    if (desc && filterContainer) {
        desc.insertAdjacentHTML('afterend', filterHTML);
    }

    // Add data attributes with names for sorting
    if (projects.length >= 2) {
        projects[0].setAttribute('data-category', 'design');
        projects[0].setAttribute('data-name', 'Graphic Design - FCC Visual Identity');
        projects[0].setAttribute('data-order', '0');

        projects[1].setAttribute('data-category', 'development');
        projects[1].setAttribute('data-name', 'ICS108 - Event Management System');
        projects[1].setAttribute('data-order', '1');

        projects[2].setAttribute('data-category', 'development');
        projects[2].setAttribute('data-name', 'ICS202 - Treasure Quest Program');
        projects[2].setAttribute('data-order', '2');

        projects[3].setAttribute('data-category', 'design');
        projects[3].setAttribute('data-name', 'Design & Simulation of 16-Bit CPU');
        projects[3].setAttribute('data-order', '3');
    }

    // Filter event listeners
    document.querySelectorAll('.filter-btn').forEach(button => {
        button.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            const filter = this.getAttribute('data-filter');
            AppState.setState('selectedFilter', filter);
            applyFilterAndSort();
        });
    });

    // Sort event listener
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            applyFilterAndSort();
        });
    }
}

function applyFilterAndSort() {
    const projectsGrid = document.querySelector('.grid.projects');
    const projects = Array.from(document.querySelectorAll('.grid.projects .card'));
    const emptyState = document.getElementById('projectsEmptyState');
    const filter = AppState.selectedFilter;
    const sortValue = document.getElementById('sortSelect')?.value || 'default';

    // Filter projects
    let visibleProjects = projects.filter(project => {
        if (filter === 'all') return true;
        return project.getAttribute('data-category') === filter;
    });

    // Sort projects
    if (sortValue !== 'default') {
        visibleProjects.sort((a, b) => {
            switch(sortValue) {
                case 'name-asc':
                    return a.getAttribute('data-name').localeCompare(b.getAttribute('data-name'));
                case 'name-desc':
                    return b.getAttribute('data-name').localeCompare(a.getAttribute('data-name'));
                case 'category':
                    const catCompare = a.getAttribute('data-category').localeCompare(b.getAttribute('data-category'));
                    if (catCompare !== 0) return catCompare;
                    return parseInt(a.getAttribute('data-order')) - parseInt(b.getAttribute('data-order'));
                default:
                    return 0;
            }
        });
    }

    // Hide all projects first
    projects.forEach(project => {
        project.style.display = 'none';
    });

    // Reorder and show visible projects
    visibleProjects.forEach(project => {
        projectsGrid.appendChild(project);
        project.style.display = 'grid';
    });

    // Show/hide empty state
    if (emptyState) {
        emptyState.style.display = visibleProjects.length === 0 ? 'block' : 'none';
    }
}

// === ENHANCED CONTACT FORM WITH COMPLEX VALIDATION ===
function initializeContactForm() {
    const form = document.getElementById('contactForm');
    const messageInput = document.getElementById('message');
    const charCount = document.getElementById('charCount');

    if (!form) return;

    loadFormData();

    if (messageInput && charCount) {
        messageInput.addEventListener('input', function() {
            const count = this.value.length;
            charCount.textContent = count;

            if (count > 450) {
                charCount.style.color = '#b91c1c';
            } else if (count > 400) {
                charCount.style.color = '#ca8a04';
            } else {
                charCount.style.color = 'var(--muted)';
            }
        });
    }

    let saveTimeout;
    form.addEventListener('input', function(e) {
        clearTimeout(saveTimeout);
        saveTimeout = setTimeout(saveFormData, 500);
    });

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        if (validateForm()) {
            showLoadingState(true);

            setTimeout(() => {
                const status = document.getElementById('formStatus');
                if (status) {
                    status.textContent = 'Message sent successfully! ✅';
                    status.className = 'status success';
                    status.style.display = 'block';

                    setTimeout(() => {
                        status.style.opacity = '1';
                        status.style.transform = 'translateY(0)';
                    }, 10);
                }

                showLoadingState(false);
                form.reset();
                sessionStorage.removeItem('contactFormData');
                if (charCount) charCount.textContent = '0';

                setTimeout(() => {
                    if (status) {
                        status.style.opacity = '0';
                        status.style.transform = 'translateY(-10px)';
                        setTimeout(() => {
                            status.style.display = 'none';
                        }, 300);
                    }
                }, 5000);
            }, 1500);
        }
    });

    form.addEventListener('blur', function(e) {
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
            validateField(e.target);
        }
    }, true);
}

function validateForm() {
    let isValid = true;
    const fields = ['name', 'email', 'message'];

    fields.forEach(field => {
        const element = document.getElementById(field);
        if (element && !validateField(element)) {
            isValid = false;
        }
    });

    return isValid;
}

function validateField(field) {
    const errorElement = document.getElementById(field.id + 'Error');
    let isValid = true;
    let errorMessage = '';

    switch(field.id) {
        case 'name':
            if (!field.value.trim()) {
                errorMessage = 'Name is required';
                isValid = false;
            } else if (field.value.length < 2) {
                errorMessage = 'Name must be at least 2 characters';
                isValid = false;
            } else if (!/^[a-zA-Z\s]+$/.test(field.value)) {
                errorMessage = 'Name can only contain letters and spaces';
                isValid = false;
            }
            break;
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!field.value.trim()) {
                errorMessage = 'Email is required';
                isValid = false;
            } else if (!emailRegex.test(field.value)) {
                errorMessage = 'Please enter a valid email (e.g., you@example.com)';
                isValid = false;
            } else if (field.value.length > 100) {
                errorMessage = 'Email is too long';
                isValid = false;
            }
            break;
        case 'message':
            if (!field.value.trim()) {
                errorMessage = 'Message is required';
                isValid = false;
            } else if (field.value.length < 10) {
                errorMessage = 'Message must be at least 10 characters';
                isValid = false;
            } else if (field.value.length > 500) {
                errorMessage = 'Message must be less than 500 characters';
                isValid = false;
            }
            break;
    }

    if (errorElement) {
        errorElement.textContent = errorMessage;
        errorElement.style.display = errorMessage ? 'block' : 'none';
        if (errorMessage) {
            field.classList.add('error-shake');
            setTimeout(() => field.classList.remove('error-shake'), 500);
        }
    }

    field.classList.toggle('invalid', !isValid);
    field.classList.toggle('valid', isValid);

    return isValid;
}

function showLoadingState(show) {
    const submitBtn = document.querySelector('#contactForm .btn.primary');
    if (!submitBtn) return;

    if (show) {
        submitBtn.innerHTML = '<div class="spinner"></div>Sending...';
        submitBtn.disabled = true;
    } else {
        submitBtn.textContent = 'Send Message';
        submitBtn.disabled = false;
    }
}

function saveFormData() {
    const formData = {
        name: document.getElementById('name')?.value || '',
        email: document.getElementById('email')?.value || '',
        message: document.getElementById('message')?.value || ''
    };
    sessionStorage.setItem('contactFormData', JSON.stringify(formData));
}

function loadFormData() {
    const saved = sessionStorage.getItem('contactFormData');
    if (saved) {
        const formData = JSON.parse(saved);
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const message = document.getElementById('message');
        const charCount = document.getElementById('charCount');

        if (name) name.value = formData.name;
        if (email) email.value = formData.email;
        if (message) {
            message.value = formData.message;
            if (charCount) charCount.textContent = formData.message.length;
        }
    }
}

// === SCROLL ANIMATIONS (PERFORMANCE OPTIMIZED) ===
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('section, .card, .pill').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// === SMOOTH NAVIGATION ===
function initializeSmoothNavigation() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// === INITIALIZE ON DOM LOAD ===
document.addEventListener('DOMContentLoaded', function() {
    updateGreeting();
    initializeNamePrompt();
    initializeAuthSystem();
    initializeTimeTracker();
    initializeProjectFilters();
    initializeSectionToggles();
    initializeContactForm();
    initializeScrollAnimations();
    initializeSmoothNavigation();

    // Fetch API data
    fetchGitHubRepos();
    fetchWeather();
    fetchQuote();
    fetchInspirationalImage();

    const yearElement = document.getElementById('year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
});

// === ERROR HANDLING ===
window.addEventListener('error', function(e) {
    if (e.target.tagName === 'IMG') {
        console.warn('Image failed to load:', e.target.src);
        e.target.style.opacity = '0.5';
        e.target.alt = 'Image not available';
    }
});