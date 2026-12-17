
//mobile navigation menu button

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");

        const icon = menuBtn.querySelector("i");

        if (icon) {
            icon.classList.toggle("fa-bars");
            icon.classList.toggle("fa-xmark");
        }
    });

    // Close the menu after clicking a navigation link
    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");

            const icon = menuBtn.querySelector("i");

            if (icon) {
                icon.classList.add("fa-bars");
                icon.classList.remove("fa-xmark");
            }
        });
    });
}



// 2. DARK AND LIGHT MODE


const themeBtn = document.getElementById("themeBtn");

if (themeBtn) {
    themeBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark-theme");

        const icon = themeBtn.querySelector("i");

        if (icon) {
            if (document.body.classList.contains("dark-theme")) {
                icon.className = "fas fa-sun";
            } else {
                icon.className = "fas fa-moon";
            }
        }
    });
}


// 3. SKILLS Section


const skills = [
    {
        name: "HTML",
        percent: 70,
        description: "Creating the structure of web pages."
    },
    {
        name: "CSS",
        percent: 70,
        description: "Designing attractive and responsive websites."
    },
    {
        name: "JavaScript",
        percent: 65,
        description: "Adding interactive features to websites."
    },
    {
        name: "Java",
        percent: 60,
        description: "Learning object-oriented programming."
    },
    {
        name: "PHP",
        percent: 50,
        description: "Learning server-side web development."
    },
    {
        name: "Database",
        percent: 70,
        description: "Learning how to store and manage data."
    }
];

const skillsContainer = document.getElementById("skillsContainer");

if (skillsContainer) {
    skillsContainer.innerHTML = "";

    skills.forEach(skill => {
        const card = document.createElement("div");

        card.className = "skill-card";

        card.innerHTML = `
            <div class="skill-top">
                <span>${skill.name}</span>
                <span class="skill-percent">${skill.percent}%</span>
            </div>

            <div class="skill-track">
                <div class="skill-fill"></div>
            </div>

            <p class="skill-description">${skill.description}</p>
        `;

        skillsContainer.appendChild(card);

        const fill = card.querySelector(".skill-fill");

       
       setTimeout(() => {
         fill.style.width = skill.percent + "%";
     }, 200);

        card.addEventListener("click", () => {
     card.classList.toggle("active");
        });
    });
}

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
    const question = item.querySelector(".faq-question");

    if (question) {
        question.addEventListener("click", () => {
            // Close other FAQ answers
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove("active");
                }
            });

            // Open or close the selected answer
            item.classList.toggle("active");
        });
    }
});


const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm) {
    contactForm.addEventListener("submit", event => {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !subject || !message) {
            formMessage.textContent = "Please complete all fields.";
            return;
        }

        formMessage.textContent =
            "Thank you, " + name + "! Your message has been checked.";

        contactForm.reset();
    });
}


// ==============================
// 6. BACK TO TOP BUTTON
// ==================

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    if (backToTop) {
        if (window.scrollY > 300) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }
    }
});

if (backToTop) {
    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


// ==============================
// 7. AUTOMATIC FOOTER YEAR
// ==============================

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}
