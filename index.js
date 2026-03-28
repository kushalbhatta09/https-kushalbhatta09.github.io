// =======================
// THEME TOGGLE
// =======================
const toggle = document.getElementById("toggle");

if (toggle) {
  toggle.addEventListener("change", () => {
    document.body.classList.toggle("dark");
  });
}

// =======================
// PROJECT CARD TILT EFFECT
// =======================
const projectItems = document.querySelectorAll('.project-item');

projectItems.forEach(item => {
  item.addEventListener('mousemove', e => {
    const rect = item.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * 10;
    const rotateY = ((x - centerX) / centerX) * 10;

    item.style.transform =
      `translateY(-15px) rotateX(${-rotateX}deg) rotateY(${rotateY}deg)`;
  });

  item.addEventListener('mouseleave', () => {
    item.style.transform =
      'translateY(-15px) rotateX(0deg) rotateY(0deg)';
  });
});

// =======================
// EXPERIENCE TOGGLE
// =======================
function toggleExperience() {
  const box = document.querySelector(".exp-box");
  if (box) box.classList.toggle("active");
}

// =======================
// PROJECT TOGGLE
// =======================
function toggleProjects() {
  const box = document.querySelector(".project-box");
  if (box) box.classList.toggle("active");
}

// =======================
// SKILL BAR ANIMATION
// =======================
const bars = document.querySelectorAll(".progress");

bars.forEach(bar => {
  const width = bar.style.width;
  bar.style.width = "0";

  setTimeout(() => {
    bar.style.transition = "1.2s ease";
    bar.style.width = width;
  }, 200);
});

// =======================
// SCROLL REVEAL (ALL SECTIONS)
// =======================
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

// apply to all hidden elements
document.querySelectorAll(".hidden").forEach(el => {
  observer.observe(el);
});

// =======================
// CONTACT FORM (SAFE)
// =======================
const form = document.getElementById("contactForm");

if (form) {
  form.addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Message Sent Successfully! ✅");
    this.reset();
  });
}