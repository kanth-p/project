AOS.init({
    duration: 800,
    once: true,
    offset: 80
});

/* ── Typing Effect ── */
const words = [
    "Digital Literacy",
    "Cyber Security",
    "Technology Awareness",
    "Online Services"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentWord = words[wordIndex];
    const typingEl = document.getElementById("typing");

    if (!isDeleting) {
        charIndex++;
    } else {
        charIndex--;
    }

    typingEl.textContent = currentWord.substring(0, charIndex);

    if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        setTimeout(typeEffect, 1800);
        return;
    }

    if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
    }

    setTimeout(typeEffect, isDeleting ? 40 : 100);
}

typeEffect();

/* ── Scroll Progress Bar ── */
const scrollProgress = document.getElementById("scrollProgress");

window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    scrollProgress.style.width = progress + "%";
});

/* ── Counter Animation (on scroll) ── */
const counters = document.querySelectorAll(".counter");
let countersAnimated = false;

function animateCounters() {
    counters.forEach(counter => {
        const target = +counter.getAttribute("data-target");
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const update = () => {
            current += step;
            if (current < target) {
                counter.innerText = Math.ceil(current);
                requestAnimationFrame(update);
            } else {
                counter.innerText = target;
            }
        };

        update();
    });
}

const statsSection = document.getElementById("stats");

const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !countersAnimated) {
            countersAnimated = true;
            animateCounters();
        }
    });
}, { threshold: 0.3 });

if (statsSection) counterObserver.observe(statsSection);

/* ── FAQ Accordion ── */
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {
        const isOpen = item.classList.contains("open");

        faqItems.forEach(i => i.classList.remove("open"));

        if (!isOpen) {
            item.classList.add("open");
        }
    });
});

/* ── Theme Toggle ── */
const themeBtn = document.getElementById("themeToggle");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
}

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
        localStorage.setItem("theme", "dark");
    } else {
        themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
        localStorage.setItem("theme", "light");
    }
});

/* ── Back to Top ── */
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
    topBtn.style.display = window.scrollY > 400 ? "flex" : "none";
});

topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ── Active Nav Link on Scroll ── */
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const top = section.offsetTop - 120;
        if (window.scrollY >= top) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        const href = link.getAttribute("href");
        if (href === `#${current}` || (href === "#" && current === "")) {
            link.classList.add("active");
        }
    });
});

/* ── Mobile Menu ── */
const hamburger = document.querySelector(".hamburger");
const mobileMenu = document.getElementById("mobileMenu");
const closeMenu = document.querySelector(".close-menu");
const overlay = document.createElement("div");
overlay.className = "menu-overlay";
document.body.appendChild(overlay);

function openMenu() {
    mobileMenu.classList.add("open");
    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
}

function closeMenuFn() {
    mobileMenu.classList.remove("open");
    overlay.classList.remove("open");
    document.body.style.overflow = "";
}

hamburger.addEventListener("click", openMenu);
closeMenu.addEventListener("click", closeMenuFn);
overlay.addEventListener("click", closeMenuFn);

mobileMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenuFn);
});

/* ── Resource Tabs ── */
const tabBtns = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");

tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        const tab = btn.getAttribute("data-tab");

        tabBtns.forEach(b => b.classList.remove("active"));
        tabPanels.forEach(p => p.classList.remove("active"));

        btn.classList.add("active");
        document.getElementById(tab).classList.add("active");
    });
});

/* ── Tips Carousel ── */
const tipCards = document.querySelectorAll(".tip-card");
const tipDots = document.querySelectorAll(".tip-dot");
let tipIndex = 0;
let tipInterval;

function showTip(index) {
    tipCards.forEach(c => c.classList.remove("active"));
    tipDots.forEach(d => d.classList.remove("active"));
    tipCards[index].classList.add("active");
    tipDots[index].classList.add("active");
    tipIndex = index;
}

function nextTip() {
    showTip((tipIndex + 1) % tipCards.length);
}

tipDots.forEach(dot => {
    dot.addEventListener("click", () => {
        showTip(+dot.getAttribute("data-tip"));
        clearInterval(tipInterval);
        tipInterval = setInterval(nextTip, 5000);
    });
});

if (tipCards.length) {
    tipInterval = setInterval(nextTip, 5000);
}

/* ── Testimonial Slider ── */
const testimonialCards = document.querySelectorAll(".testimonial-card");
const sliderDots = document.querySelectorAll(".slider-dot");
const prevBtn = document.querySelector(".slider-btn.prev");
const nextBtn = document.querySelector(".slider-btn.next");
let slideIndex = 0;
let slideInterval;

function showSlide(index) {
    testimonialCards.forEach(c => c.classList.remove("active"));
    sliderDots.forEach(d => d.classList.remove("active"));
    testimonialCards[index].classList.add("active");
    sliderDots[index].classList.add("active");
    slideIndex = index;
}

function nextSlide() {
    showSlide((slideIndex + 1) % testimonialCards.length);
}

function prevSlide() {
    showSlide((slideIndex - 1 + testimonialCards.length) % testimonialCards.length);
}

if (prevBtn) prevBtn.addEventListener("click", () => { prevSlide(); resetSlideInterval(); });
if (nextBtn) nextBtn.addEventListener("click", () => { nextSlide(); resetSlideInterval(); });

sliderDots.forEach(dot => {
    dot.addEventListener("click", () => {
        showSlide(+dot.getAttribute("data-slide"));
        resetSlideInterval();
    });
});

function resetSlideInterval() {
    clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, 6000);
}

if (testimonialCards.length) {
    slideInterval = setInterval(nextSlide, 6000);
}

/* ── Service Card "Learn More" ── */
const serviceCards = document.querySelectorAll(".service-card");

const serviceMessages = {
    payments: "Scroll down to Resources → Payments for UPI safety tips!",
    security: "Check Resources → Security for scam prevention guides!",
    govt: "Visit Resources → Govt Services for DigiLocker & UMANG help!",
    literacy: "Contact us to join our next Digital Literacy workshop!"
};

serviceCards.forEach(card => {
    const btn = card.querySelector(".card-btn");
    btn.addEventListener("click", () => {
        const service = card.getAttribute("data-service");
        showToast(serviceMessages[service]);

        if (service === "literacy") {
            document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
        } else {
            document.getElementById("resources").scrollIntoView({ behavior: "smooth" });
        }
    });
});

/* ── Toast Notification ── */
const toast = document.getElementById("toast");
const toastMessage = document.getElementById("toastMessage");

function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 3500);
}

/* ── Contact Form ── */
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", e => {
    e.preventDefault();

    const submitBtn = contactForm.querySelector(".submit-btn");
    submitBtn.classList.add("loading");

    setTimeout(() => {
        submitBtn.classList.remove("loading");
        showToast("Message sent successfully! We'll get back to you soon.");
        contactForm.reset();
    }, 1500);
});

/* ── Newsletter Form ── */
const newsletterForm = document.getElementById("newsletterForm");

newsletterForm.addEventListener("submit", e => {
    e.preventDefault();
    showToast("Subscribed! You'll receive workshop alerts and safety tips.");
    newsletterForm.reset();
});

/* ── Card Tilt Effect ── */
serviceCards.forEach(card => {
    card.addEventListener("mousemove", e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "";
    });
});
