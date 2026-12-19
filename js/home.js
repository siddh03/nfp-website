// ===== Home page scripts =====

// Counter animation: counts up when the section comes into view
const counters = document.querySelectorAll(".counter");

// "Years" counter: calculate from founding year
counters.forEach(function (counter) {
  const since = counter.getAttribute("data-since");
  if (since) {
    counter.setAttribute("data-target", new Date().getFullYear() - since);
  }
});

function runCounter(counter) {
  const target = +counter.getAttribute("data-target");
  const duration = 2000;              // 2 seconds
  const stepTime = 20;
  const steps = duration / stepTime;
  const increment = target / steps;
  let current = 0;

  const timer = setInterval(function () {
    current += increment;
    if (current >= target) {
      counter.textContent = target;
      clearInterval(timer);
    } else {
      counter.textContent = Math.floor(current);
    }
  }, stepTime);
}

// Start counting only when visible on screen (runs once)
const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      runCounter(entry.target);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

counters.forEach(function (counter) {
  observer.observe(counter);
});

// ===== Testimonial slider =====
const track = document.querySelector(".testimonial-track");

if (track) {
  const prevBtn = document.querySelector(".testimonial-btn.prev");
  const nextBtn = document.querySelector(".testimonial-btn.next");

  // Width of one card + gap
  function slideWidth() {
    const slide = track.querySelector(".testimonial-slide");
    return slide.offsetWidth + 24;
  }

  function next() {
    // At the end? Go back to the start
    if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 5) {
      track.scrollTo({ left: 0 });
    } else {
      track.scrollBy({ left: slideWidth() });
    }
  }

  function prev() {
    if (track.scrollLeft <= 5) {
      track.scrollTo({ left: track.scrollWidth });
    } else {
      track.scrollBy({ left: -slideWidth() });
    }
  }

  nextBtn.addEventListener("click", next);
  prevBtn.addEventListener("click", prev);

  // Auto-slide every 4 seconds, pause when the mouse is over it
  let auto = setInterval(next, 4000);
  track.addEventListener("mouseenter", function () { clearInterval(auto); });
  track.addEventListener("mouseleave", function () { auto = setInterval(next, 4000); });
}
