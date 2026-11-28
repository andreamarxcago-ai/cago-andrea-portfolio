// 1. Load portfolio data from JSON file and display sections
document.addEventListener("DOMContentLoaded", loadPortfolio);

async function loadPortfolio() {
    const heroContent = document.getElementById("hero-content");

    heroContent.innerHTML = "<p>Loading portfolio...</p>";

    try {
        const response = await fetch("data/portfolio.json");

        if (!response.ok) {
            throw new Error("Unable to load portfolio data.");
        }

        const data = await response.json();

        // Display all portfolio sections
        displayHero(data.personalInfo);
        displayAbout(data.personalInfo);
        displayInterests(data.interests);
        displaySkills(data.skills);
        displayProjects(data.projects);
        displayEducation(data.education);
        displayContact(data.contact);
        displayFooter(data.footer);
        initializeScrollReveal();

    } catch (error) {
        console.error("Error loading portfolio:", error);

        document.getElementById("hero-content").innerHTML =
            "<p>Sorry, the portfolio data could not be loaded. Please try again later.</p>";
    }
}

// 2. Display Home / Hero Section
function displayHero(personalInfo) {
    const heroContent = document.getElementById("hero-content");

    heroContent.innerHTML = `
        <div class="hero-container">
            <div class="hero-text">
                <h3>Hello! I'm ${personalInfo.firstName}.</h3>
                <h1>${personalInfo.fullName}</h1>
                <h3>${personalInfo.role}</h3>
                <p>${personalInfo.tagline}</p>

                <a href="${personalInfo.ctaLink}" class="btn">
                    ${personalInfo.ctaText}
                </a>
            </div>

            <div class="hero-image">
                <img src="${personalInfo.profileImage}"
                     alt="Profile photo of ${personalInfo.fullName}">
            </div>
        </div>
    `;
}

// 3. Display About Me Section
function displayAbout(personalInfo) {
    const aboutContent = document.getElementById("about-content");

    aboutContent.innerHTML = `
        <div class="about-content">
            <p>${personalInfo.about}</p>
            <h3>Career Goal</h3>
            <p>${personalInfo.careerGoal}</p>
        </div>
    `;
}

// 4. Display Personal Interests
function displayInterests(interests) {
    const interestsContent = document.getElementById("interests-content");

    interestsContent.innerHTML = `
        <div class="interests-grid">
            ${interests.map(interest => `
                <div class="interest-card">
                    <h3>${interest.name}</h3>
                    <p>${interest.description}</p>
                </div>
            `).join("")}
        </div>
    `;
}

// 5. Display Skills
function displaySkills(skills) {
    const skillsContent = document.getElementById("skills-content");

    skillsContent.innerHTML = `
        <div class="skills-grid">
            ${skills.map(skill => `
                <div class="skill-card">
                    <h3>${skill.category}</h3>
                    <ul>
                        ${skill.items.map(item => `
                            <li>${item}</li>
                        `).join("")}
                    </ul>
                </div>
            `).join("")}
        </div>
    `;
}

// 6. Display Projects
function displayProjects(projects) {
    const projectsContent = document.getElementById("projects-content");

    projectsContent.innerHTML = `
        <div class="projects-grid">
            ${projects.map(project => `
                <div class="project-card">
                    <img src="${project.image}" alt="${project.title} preview">

                    <div class="project-info">
                        <h3>${project.title}</h3>
                        <p>${project.description}</p>

                        <div class="technologies">
                            ${project.technologies.map(technology => `
                                <span>${technology}</span>
                            `).join("")}
                        </div>

                        ${
                            project.link
                                ? `<a href="${project.link}" class="project-link"
                                      target="_blank" rel="noopener noreferrer">
                                      View Project
                                   </a>`
                                : `<span class="project-link">Link Not Available</span>`
                        }
                    </div>
                </div>
            `).join("")}
        </div>
    `;
}

// 7. Display Education
function displayEducation(education) {
    const educationContent = document.getElementById("education-content");

    educationContent.innerHTML = `
        <div class="education-list">
            ${education.map(record => `
                <div class="education-card">
                    <h3>${record.level}</h3>
                    <h4>${record.program}</h4>
                    <p><strong>${record.institution}</strong></p>
                    <p>${record.location}</p>
                    <p>${record.dates}</p>
                    <p>${record.description}</p>
                </div>
            `).join("")}
        </div>
    `;
}

// 8. Display Contact
function displayContact(contact) {
    const contactContent = document.getElementById("contact-content");

    contactContent.innerHTML = `
        <div class="contact-content">
            <p>Feel free to reach out to me!</p>

            <p>
                <strong>Email:</strong>
                <a href="mailto:${contact.email}">
                    ${contact.email}
                </a>
            </p>

            <div class="social-links">
                ${contact.socialLinks.map(social => `
                    <a href="${social.url}"
                       target="_blank"
                       rel="noopener noreferrer">
                        ${social.platform}
                    </a>
                `).join("")}
            </div>
        </div>
    `;
}

// 9. Display Footer
function displayFooter(footer) {
    const footerContent = document.getElementById("footer-content");

    footerContent.innerHTML = `
        <div class="footer-content">
            <p>${footer.siteName}</p>
            <p>${footer.copyright}</p>
        </div>
    `;
}

// 10. Dark / Light Mode Toggle
const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeToggle.textContent = "Light Mode";
    } else {
        themeToggle.textContent = "Dark Mode";
    }
});

// 11. Back to Top Button
const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// 12. Active Navigation Highlight
const sections = document.querySelectorAll("main section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", function () {
    let currentSection = "";

    const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 10;

    if (atBottom) {
        currentSection = "contact";
    } else {
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionTop + sectionHeight
            ) {
                currentSection = section.getAttribute("id");
            }
        });
    }

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }
    });
});

// 13. Scroll Reveal Animation
function initializeScrollReveal() {
    const revealElements = document.querySelectorAll(
        ".section h2, .about-content, .interest-card, .skill-card, .project-card, .education-card, .contact-content"
    );

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
}