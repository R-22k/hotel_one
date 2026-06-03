const header = document.getElementById("header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

const counters = document.querySelectorAll(".counter");

const animateCounter = (counter) => {
  const target = +counter.getAttribute("data-target");

  let current = 0;

  const increment = target / 100;

  const updateCounter = () => {
    if (current < target) {
      current += increment;

      counter.innerText = Math.ceil(current);

      requestAnimationFrame(updateCounter);
    } else {
      counter.innerText = target >= 1000 ? target.toLocaleString() : target;
    }
  };

  updateCounter();
};

const statsSection = document.querySelector(".stats");

const observer = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) {
    counters.forEach((counter) => {
      animateCounter(counter);
    });

    observer.disconnect();
  }
});

observer.observe(statsSection);

const testimonials = document.querySelectorAll(".testimonial");

let currentTestimonial = 0;

setInterval(() => {
  testimonials[currentTestimonial].classList.remove("active");

  currentTestimonial++;

  if (currentTestimonial >= testimonials.length) {
    currentTestimonial = 0;
  }

  testimonials[currentTestimonial].classList.add("active");
}, 5000);

const tripType = document.getElementById("tripType");

const recommendation = document.getElementById("recommendationResult");

if (tripType) {
  tripType.addEventListener("change", () => {
    const value = tripType.value;

    if (value === "Business") {
      recommendation.innerHTML = "Executive Room + Lounge Access";
    } else if (value === "Family") {
      recommendation.innerHTML = "Deluxe Suite + Pool Access";
    } else if (value === "Honeymoon") {
      recommendation.innerHTML = "Presidential Suite + Spa Package";
    } else if (value === "Vacation") {
      recommendation.innerHTML = "Executive Room + Infinity Pool";
    }
  });
}

const slides = document.querySelectorAll(".slide");

let currentSlide = 0;

function changeSlide() {
  slides[currentSlide].classList.remove("active");

  currentSlide++;

  if (currentSlide >= slides.length) {
    currentSlide = 0;
  }

  slides[currentSlide].classList.add("active");
}

setInterval(changeSlide, 4000);

const hamburger = document.querySelector(".hamburger");

const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

const scrollBtn = document.getElementById("scrollTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 500) {
    scrollBtn.style.display = "block";
  } else {
    scrollBtn.style.display = "none";
  }
});

scrollBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
