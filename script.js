document.addEventListener('DOMContentLoaded', () => {
    fetch('data.json')
        .then(response => response.json())
        .then(data => {
            populateContent(data);
            setupTheme(data.theme);
        });

    function populateContent(data) {
        document.title = data.projectName;
        document.querySelector('.logo').textContent = data.author;
        document.getElementById('hero-title').textContent = data.sections.find(s => s.name === 'Hero').content;
        document.getElementById('hero-subtitle').textContent = data.role;
        document.getElementById('about-content').textContent = data.sections.find(s => s.name === 'About').content;

        const skillsList = document.getElementById('skills-list');
        const skills = data.sections.find(s => s.name === 'Skills').content;
        skills.forEach(skill => {
            const li = document.createElement('li');
            li.textContent = skill;
            skillsList.appendChild(li);
        });

        const projectsContainer = document.getElementById('projects-container');
        const projects = data.sections.find(s => s.name === 'Projects').content;
        projects.forEach(project => {
            const projectCard = document.createElement('div');
            projectCard.className = 'project-card';
            projectCard.innerHTML = `
                <h3>${project.title}</h3>
                <p>${project.description}</p>
            `;
            projectsContainer.appendChild(projectCard);
        });

        const contactInfo = document.getElementById('contact-info');
        const contact = data.sections.find(s => s.name === 'Contact').content;
        contactInfo.innerHTML = `
            <a href="mailto:${contact.email}">Email</a>
            <a href="${contact.linkedin}" target="_blank">LinkedIn</a>
            <a href="${contact.github}" target="_blank">GitHub</a>
        `;
    }

    function setupTheme(theme) {
        const themeToggle = document.getElementById('theme-toggle');
        const root = document.documentElement;

        if (theme.darkMode) {
            themeToggle.addEventListener('click', () => {
                const currentTheme = root.getAttribute('data-theme');
                if (currentTheme === 'dark') {
                    root.removeAttribute('data-theme');
                    themeToggle.textContent = 'Dark Mode';
                } else {
                    root.setAttribute('data-theme', 'dark');
                    themeToggle.textContent = 'Light Mode';
                }
            });
        }

        if (theme.animations) {
            const animatedElements = document.querySelectorAll('section');
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.animation = `fadeInUp 1s ease-out`;
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.1 });

            animatedElements.forEach(el => {
                observer.observe(el);
            });
        }
    }
});

const style = document.createElement('style');
style.innerHTML = `
@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
`;
document.head.appendChild(style);
