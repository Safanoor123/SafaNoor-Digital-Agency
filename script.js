
  
  // Mobile menu
  function toggleMenu() {
    document.getElementById('mobileMenu').classList.toggle('open');
  }
const cards = document.querySelectorAll('.service-card');

cards.forEach(card => {
  const dot = card.querySelector('.tracker-dot');

  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();

    let x = e.clientX - rect.left;
    let y = e.clientY - rect.top;

    dot.style.transform = `translate(${x}px, ${y}px)`;
  });

  card.addEventListener('mouseleave', () => {
    dot.style.transform = `translate(15px, 15px)`;
  });
});
  // Scroll to top
  window.addEventListener('scroll', () => {
    const st = document.getElementById('scrollTop');
    if (window.scrollY > 400) st.classList.add('visible');
  else st.classList.remove('visible');
  });

  // Toast
  function showToast(msg) {
    const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3000);
  }

  // Fade in observer
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        // Animate skill bars
        e.target.querySelectorAll('.skill-bar-fill').forEach(b => {
          b.style.width = b.dataset.width;
        });
        // Animate counters
        e.target.querySelectorAll('.stat-num[data-target]').forEach(el => {
          animateCounter(el);
        });
      }
    });
  }, {threshold: 0.15 });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

  // Also observe stat section directly
  const statsSection = document.querySelector('.stats');
  if (statsSection) {
    const statObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.stat-num[data-target]').forEach(el => animateCounter(el));
      }
    });
    }, {threshold: 0.3 });
  statObs.observe(statsSection);
  }

  function animateCounter(el) {
    if (el.dataset.animated) return;
  el.dataset.animated = true;
  const target = parseInt(el.dataset.target);
    const suffix = target > 10 ? '+' : '';
  let start = 0;
  const duration = 1500;
  const step = target / (duration / 16);
    const timer = setInterval(() => {
    start += step;
      if (start >= target) {start = target; clearInterval(timer); }
  el.textContent = Math.floor(start) + suffix;
    }, 16);
  }

  // Portfolio filter
  function filterPortfolio(btn, cat) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
    document.querySelectorAll('.portfolio-item').forEach(item => {
      if (cat === 'all' || item.dataset.cat === cat) {
    item.style.display = 'flex';
  item.style.opacity = '0';
  item.style.transform = 'scale(0.9)';
        setTimeout(() => {item.style.opacity = '1'; item.style.transform = 'scale(1)'; }, 50);
      } else {
    item.style.display = 'none';
      }
    });
  }
  document.querySelectorAll('.portfolio-item').forEach(item => {
    item.style.transition = 'opacity .3s, transform .3s';
  });

  // Testimonials slider
  let currentSlide = 0;
  const totalSlides = 2;

  function slideTestimonials(dir) {
    currentSlide = (currentSlide + dir + totalSlides) % totalSlides;
  updateSlider();
  }

  function goToSlide(idx) {
    currentSlide = idx;
  updateSlider();
  }

  function updateSlider() {
    const track = document.getElementById('testimonialsTrack');
  const cardW = track.children[0].offsetWidth + 24;
  track.style.transform = `translateX(-${currentSlide * cardW}px)`;
    document.querySelectorAll('.dot').forEach((d, i) => {
    d.classList.toggle('active', i === currentSlide);
    });
  }

  // Auto-slide
  setInterval(() => slideTestimonials(1), 4000);

  // Contact form
  function submitForm() {
    const name = document.getElementById('contactName').value.trim();
  const email = document.getElementById('contactEmail').value.trim();
  const msg = document.getElementById('contactMessage').value.trim();
  if (!name || !email || !msg) {showToast('⚠️ Please fill all required fields!'); return; }
  showToast('✅ Message sent! We will contact you soon.');
  document.getElementById('contactName').value = '';
  document.getElementById('contactEmail').value = '';
  document.getElementById('contactMessage').value = '';
  document.getElementById('contactService').value = '';
  }

  // Newsletter
  function subscribeNewsletter() {
    const email = document.getElementById('newsletterEmail').value.trim();
  if (!email || !email.includes('@')) {showToast('⚠️ Please enter a valid email!'); return; }
  showToast('🎉 Subscribed! Check your inbox for updates.');
  document.getElementById('newsletterEmail').value = '';
  }

  // Active nav on scroll
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 100;
    sections.forEach(s => {
      if (scrollPos >= s.offsetTop && scrollPos < s.offsetTop + s.offsetHeight) {
    document.querySelectorAll('.nav-links a').forEach(a => {
      a.classList.remove('active');
      if (a.getAttribute('href') === '#' + s.id) a.classList.add('active');
    });
      }
    });
  });
// ===== STATS CARDS ADVANCED EFFECT =====
const statCards = document.querySelectorAll(".stat-item");

statCards.forEach(card => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // glow follow
    card.style.setProperty("--x", x + "px");
    card.style.setProperty("--y", y + "px");

    // 3D tilt
    const rotateX = (y / rect.height - 0.5) * 18;
    const rotateY = (x / rect.width - 0.5) * -18;

    card.style.transform =
      `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform =
      "rotateX(0deg) rotateY(0deg) scale(1)";
  });
});
/* =========================
   MINI ROBOT CURSOR
========================= */

// CREATE ROBOT

const robotCursor = document.createElement("div");

robotCursor.classList.add("robot-cursor");

robotCursor.innerHTML = `
  
  <div class="head">
    <div class="eye"></div>
    <div class="eye"></div>
  </div>

  <div class="body"></div>

  <div class="arm left-arm"></div>
  <div class="arm right-arm"></div>

  <div class="leg left-leg"></div>
  <div class="leg right-leg"></div>

`;

document.body.appendChild(robotCursor);


// MOVE ROBOT WITH CURSOR

document.addEventListener("mousemove", (e) => {

  robotCursor.style.left = e.clientX + "px";
  robotCursor.style.top = e.clientY + "px";

  // PARTICLES

  const particle = document.createElement("div");

  particle.classList.add("robot-particle");

  document.body.appendChild(particle);

  particle.style.left = e.clientX + "px";
  particle.style.top = e.clientY + "px";

  // RANDOM MOVE

  let x = (Math.random() - 0.5) * 120;
  let y = (Math.random() - 0.5) * 120;

  particle.style.setProperty("--x", x + "px");
  particle.style.setProperty("--y", y + "px");

  // REMOVE

  setTimeout(() => {
    particle.remove();
  }, 800);

});


// ROBOT JUMP EFFECT ON CLICK

document.addEventListener("click", () => {

  robotCursor.style.transform =
    "translate(-50%,-50%) scale(1.2) rotate(10deg)";

  setTimeout(() => {

    robotCursor.style.transform =
      "translate(-50%,-50%) scale(1) rotate(0deg)";

  }, 200);

});
// ROBOT EYE COLOR CHANGE

const eyes = document.querySelectorAll(".eye");

setInterval(() => {

  eyes.forEach((eye) => {

    eye.style.background = "#fff";
    eye.style.boxShadow = "0 0 20px #fff";

    setTimeout(() => {

      eye.style.background = "#00eaff";
      eye.style.boxShadow = "0 0 20px #00eaff";

    }, 250);

  });

}, 3500);


// ROBOT FOLLOW MOUSE EFFECT

const robot = document.querySelector(".robot");

document.addEventListener("mousemove", (e) => {

  let x = (window.innerWidth / 2 - e.pageX) / 30;
  let y = (window.innerHeight / 2 - e.pageY) / 30;

  robot.style.transform = `
    rotateY(${x}deg)
    rotateX(${-y}deg)
  `;

});


// SKILL BAR ANIMATION

window.addEventListener("load", () => {

  document.querySelector(".fill1").style.width = "90%";
  document.querySelector(".fill2").style.width = "85%";
  document.querySelector(".fill3").style.width = "95%";
  document.querySelector(".fill4").style.width = "88%";

});
/* =========================
   MAGNETIC CARD EFFECT
========================= */

const heroCards =
  document.querySelectorAll(".hero-card");

heroCards.forEach((card) => {

  card.addEventListener("mousemove", (e) => {

    const rect =
      card.getBoundingClientRect();

    const x =
      e.clientX - rect.left;

    const y =
      e.clientY - rect.top;

    // ROTATION

    const rotateY =
      ((x / rect.width) - 0.5) * 20;

    const rotateX =
      ((y / rect.height) - 0.5) * -20;

    card.style.transform =
      `
      perspective(1000px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      scale(1.05)
    `;

    // GLOW FOLLOW

    const glow =
      card.querySelector(".card-glow");

    glow.style.left =
      x - 90 + "px";

    glow.style.top =
      y - 90 + "px";

    // SHAPES MOVE

    const shapes =
      card.querySelectorAll(".shape");

    shapes.forEach((shape, index) => {

      let speed =
        (index + 1) * 12;

      let moveX =
        (x - rect.width / 2) / speed;

      let moveY =
        (y - rect.height / 2) / speed;

      shape.style.transform =
        `
        translate(${moveX}px,
        ${moveY}px)
      `;

    });

  });

  // RESET

  card.addEventListener("mouseleave", () => {

    card.style.transform =
      `
      perspective(1000px)
      rotateX(0deg)
      rotateY(0deg)
      scale(1)
    `;

    card.querySelectorAll(".shape")
      .forEach((shape) => {

        shape.style.transform =
          "translate(0px,0px)";

      });

  });

});


/* =========================
   FLOATING ANIMATION
========================= */

heroCards.forEach((card, index) => {

  card.animate([

    {
      transform: "translateY(0px)"
    },

    {
      transform: "translateY(-15px)"
    },

    {
      transform: "translateY(0px)"
    }

  ], {

    duration: 3000 + index * 400,

    iterations: Infinity

  });

});
/* =========================
   3D MAGNETIC EFFECT
========================= */

const ultraCards =
  document.querySelectorAll(".ultra-card");

ultraCards.forEach((card) => {

  card.addEventListener("mousemove", (e) => {

    const rect =
      card.getBoundingClientRect();

    const x =
      e.clientX - rect.left;

    const y =
      e.clientY - rect.top;

    // ROTATION

    const rotateY =
      ((x / rect.width) - 0.5) * 20;

    const rotateX =
      ((y / rect.height) - 0.5) * -20;

    card.style.transform =
      `
      perspective(1000px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      scale(1.03)
    `;

    // LIGHT FOLLOW

    const light =
      card.querySelector(".mouse-light");

    light.style.left =
      x + "px";

    light.style.top =
      y + "px";

  });

  // RESET

  card.addEventListener("mouseleave", () => {

    card.style.transform =
      `
      perspective(1000px)
      rotateX(0deg)
      rotateY(0deg)
      scale(1)
    `;

  });

});


/* =========================
   FLOATING ORBS
========================= */

document.querySelectorAll(".orb")
  .forEach((orb, index) => {

    orb.animate([

      {
        transform: "translateY(0px)"
      },

      {
        transform: "translateY(-25px)"
      },

      {
        transform: "translateY(0px)"
      }

    ], {

      duration: 3000 + index * 500,
      iterations: Infinity

    });

  });


/* =========================
   PARTICLES GENERATOR
========================= */

document.querySelectorAll(".particles")
  .forEach(container => {

    for (let i = 0; i < 18; i++) {

      let particle =
        document.createElement("span");

      particle.style.position = "absolute";

      particle.style.width =
        Math.random() * 6 + 4 + "px";

      particle.style.height =
        particle.style.width;

      particle.style.borderRadius = "50%";

      particle.style.background =
        "rgba(255,255,255,0.5)";

      particle.style.left =
        Math.random() * 100 + "%";

      particle.style.top =
        Math.random() * 100 + "%";

      particle.style.animation =
        `floatParticle
    ${Math.random() * 6 + 4}s
    linear infinite`;

      container.appendChild(particle);

    }

  });


/* =========================
   FLOAT PARTICLES KEYFRAME
========================= */

const style =
  document.createElement("style");

style.innerHTML = `

@keyframes floatParticle{

  0%{
    transform:
    translateY(0px);
    opacity:0;
  }

  50%{
    opacity:1;
  }

  100%{
    transform:
    translateY(-120px);
    opacity:0;
  }

}

`;

document.head.appendChild(style);
document.addEventListener("DOMContentLoaded", () => {

  // ===== FADE ANIMATION =====
  const fade = document.querySelectorAll('.fade-in');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  });

  fade.forEach(el => observer.observe(el));


  // ===== ROBOT ANIMATION =====
  const cards = document.querySelectorAll('.service-card');

  cards.forEach(card => {
    card.addEventListener('mouseenter', () => {

      card.classList.remove('active');

      setTimeout(() => {
        card.classList.add('active');
      }, 1200);

    });

    card.addEventListener('mouseleave', () => {
      card.classList.remove('active');
    });
  });

});