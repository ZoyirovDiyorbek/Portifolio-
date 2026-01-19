// Theme Toggle - Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('themeToggle');
    const html = document.documentElement;

    // Check for saved theme preference or default to light mode
    const savedTheme = localStorage.getItem('theme');
    const currentTheme = savedTheme || 'light';
    
    // #region agent log
    fetch('http://127.0.0.1:7249/ingest/fb25c39a-3b0d-4ee2-9832-dbb38410d11e',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'script.js:10',message:'Theme initialization',data:{savedTheme:savedTheme,currentTheme:currentTheme},timestamp:Date.now(),sessionId:'debug-session',runId:'init',hypothesisId:'A'})}).catch(()=>{});
    // #endregion
    
    html.setAttribute('data-theme', currentTheme);

    themeToggle.addEventListener('click', () => {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        // #region agent log
        fetch('http://127.0.0.1:7249/ingest/fb25c39a-3b0d-4ee2-9832-dbb38410d11e',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'script.js:19',message:'Theme toggle clicked',data:{oldTheme:currentTheme,newTheme:newTheme},timestamp:Date.now(),sessionId:'debug-session',runId:'toggle',hypothesisId:'A'})}).catch(()=>{});
        // #endregion
        
        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        // #region agent log
        const storedValue = localStorage.getItem('theme');
        fetch('http://127.0.0.1:7249/ingest/fb25c39a-3b0d-4ee2-9832-dbb38410d11e',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'script.js:25',message:'Theme saved to localStorage',data:{storedValue:storedValue,matches:storedValue===newTheme},timestamp:Date.now(),sessionId:'debug-session',runId:'toggle',hypothesisId:'A'})}).catch(()=>{});
        // #endregion
    });
});

// Mobile Menu Toggle - Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            mobileMenuToggle.classList.toggle('active');
        });
    }
});

// Smooth Scrolling - Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const navMenu = document.querySelector('.nav-menu');
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                // Close mobile menu if open
                if (navMenu && mobileMenuToggle) {
                    navMenu.classList.remove('active');
                    mobileMenuToggle.classList.remove('active');
                }
            }
        });
    });

    // Navbar Scroll Effect
    let lastScroll = 0;
    const navbar = document.getElementById('navbar');

    if (navbar) {
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            
            if (currentScroll > 100) {
                navbar.style.boxShadow = '0 2px 10px var(--shadow-lg)';
            } else {
                navbar.style.boxShadow = 'none';
            }
            
            lastScroll = currentScroll;
        });
    }
});

// GitHub API Integration
async function fetchGitHubProjects() {
    const username = 'ZoyirovDiyorbek';
    const projectsGrid = document.getElementById('projectsGrid');
    
    try {
        // Fetch repositories with pagination to get more projects
        let allRepos = [];
        let page = 1;
        const perPage = 30;
        
        // Fetch multiple pages to ensure we get enough projects
        while (allRepos.length < 20 && page <= 3) {
            const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=${perPage}&page=${page}&type=all`);
            
            if (!response.ok) {
                throw new Error('Failed to fetch repositories');
            }
            
            const repos = await response.json();
            
            if (repos.length === 0) {
                break;
            }
            
            allRepos = allRepos.concat(repos);
            page++;
        }
        
        // Filter out forks and the portfolio repo itself
        const filteredRepos = allRepos
            .filter(repo => !repo.fork && repo.name.toLowerCase() !== 'portifolio')
            .slice(0, 12); // Get top 12 projects
        
        if (filteredRepos.length === 0) {
            projectsGrid.innerHTML = '<div class="project-card"><p>No projects found. Please check back later.</p></div>';
            return;
        }
        
        // Clear loading state
        projectsGrid.innerHTML = '';
        
        // Create project cards
        filteredRepos.forEach(repo => {
            const projectCard = createProjectCard(repo);
            projectsGrid.appendChild(projectCard);
        });
        
    } catch (error) {
        console.error('Error fetching GitHub projects:', error);
        projectsGrid.innerHTML = '<div class="project-card"><p style="color: var(--text-secondary);">Unable to load projects. Please check your internet connection or try again later.</p></div>';
    }
}

function createProjectCard(repo) {
    const card = document.createElement('div');
    card.className = 'project-card';
    
    const description = repo.description || 'No description available';
    const language = repo.language || 'Code';
    const stars = repo.stargazers_count || 0;
    const forks = repo.forks_count || 0;
    const updated = new Date(repo.updated_at).toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    });
    
    card.innerHTML = `
        <div class="project-header">
            <h3 class="project-name">${repo.name}</h3>
            <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" class="project-link" aria-label="View ${repo.name} on GitHub">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                    <polyline points="15 3 21 3 21 9"></polyline>
                    <line x1="10" y1="14" x2="21" y2="3"></line>
                </svg>
            </a>
        </div>
        <p class="project-description">${description}</p>
        <div class="project-footer">
            <span class="project-lang">${language}</span>
            <div class="project-stats">
                <span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                    </svg>
                    ${stars}
                </span>
                <span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path>
                        <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path>
                        <path d="M4 22h16"></path>
                        <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path>
                        <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path>
                        <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path>
                    </svg>
                    ${forks}
                </span>
            </div>
        </div>
    `;
    
    return card;
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe sections for fade-in animation
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
    
    // Fetch GitHub projects after DOM is loaded
    fetchGitHubProjects();
    
    // Slow motion video effect
    const heroVideo = document.querySelector('.hero-video');
    if (heroVideo) {
        heroVideo.playbackRate = 0.5; // Slow motion - 50% speed
        heroVideo.addEventListener('loadedmetadata', () => {
            heroVideo.play();
        });
    }
});

