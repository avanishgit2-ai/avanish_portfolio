// Loader hide
window.addEventListener('load', () => setTimeout(() => document.getElementById('loader').classList.add('hide'), 1400));

// Scroll top btn
window.addEventListener('scroll', () => document.getElementById('scrollTop').classList.toggle('visible', scrollY > 300));

// Counter animation
function animateCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = +el.dataset.count;
    let cur = 0, step = target / 45;
    const t = setInterval(() => {
      cur = Math.min(cur + step, target);
      el.textContent = Math.ceil(cur) + '+';
      if (cur >= target) clearInterval(t);
    }, 30);
  });
}
setTimeout(animateCounters, 1500);

// Filter with re-animate
function filterProjects(cat, btn) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  let delay = 0;
  document.querySelectorAll('.project-card').forEach(card => {
    const show = cat === 'all' || card.dataset.cat.includes(cat);
    if (show) {
      card.style.display = '';
      card.style.opacity = '0';
      card.style.transform = 'translateY(24px)';
      card.style.animation = 'none';
      card.offsetHeight;
      card.style.animation = `cardIn .4s ease ${delay}s forwards`;
      delay += 0.06;
    } else {
      card.style.display = 'none';
    }
  });
}

// Modal
function openModal() { document.getElementById('modalOverlay').classList.add('open'); }
function closeModal() { document.getElementById('modalOverlay').classList.remove('open'); }
function closeModalOutside(e) { if (e.target.id === 'modalOverlay') closeModal(); }

// Toast
function showToast(message, duration = 3000) {
  const toast = document.getElementById("toast");
  toast.innerText = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), duration);
}
document.querySelector(".btn-submit").addEventListener("click", async () => {
  const inputs = document.querySelectorAll(".modal input, .modal textarea");
  const name    = inputs[0].value.trim();
  const email   = inputs[1].value.trim();
  const subject = inputs[2].value.trim();
  const message = inputs[3].value.trim();

  if (!name) return showToast("⚠️ Please enter your name.");
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return showToast("⚠️ Please enter a valid email.");
  if (!subject) return showToast("⚠️ Please enter a subject.");
  if (!message) return showToast("⚠️ Please enter your message.");

  const btn = document.querySelector(".btn-submit");
  btn.textContent = "Sending...";
  btn.disabled = true;

  try {
    const res = await fetch("https://formspree.io/f/xnqexample", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({ name, email, subject, message })
    });

    if (res.ok) {
      showToast("✅ Message sent successfully!");
      inputs.forEach(i => i.value = "");
      closeModal();
    } else {
      showToast("❌ Failed to send.");
    }

  } catch {
    showToast("❌ Network error.");
  } finally {
    btn.textContent = "Send Message ✈";
    btn.disabled = false;
  }
});