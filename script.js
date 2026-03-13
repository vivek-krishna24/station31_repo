const restaurantData = {
  name: "Station 31 Kitchen",
  tagline: "A polished neighborhood table with easy charm and craveable Southern comfort.",
  cuisineType: "Southern comfort cuisine",
  location: "104 Chesser Dr, Chelsea, AL 35043",
  description:
    "Station 31 Kitchen serves Chelsea with an approachable, energetic dining experience built around comfort food favorites, familiar hospitality, and a room that feels lively from lunch through the evening.",
  specialties: [
    "Fried Mushrooms",
    "Fried Green Tomato Chips",
    "Shareable starters",
    "Brunch-ready comfort plates"
  ],
  phone: "(205) 677-2158",
  phoneHref: "+12056772158",
  email: "",
  openingHours: [
    "Monday-Thursday: 11:00 AM - 9:00 PM",
    "Friday-Saturday: 11:00 AM - 10:00 PM",
    "Sunday Brunch & Supper: 10:00 AM - 8:00 PM"
  ],
  metrics: [
    { value: "4.5/5", label: "827 guest reviews" },
    { value: "$10-20", label: "Per person" },
    { value: "Dine-in", label: "Takeout available" }
  ],
  about: {
    story:
      "Station 31 Kitchen is positioned like a neighborhood mainstay with a little extra polish. It is the kind of spot built for regulars, first dates, work lunches, and family dinners, with an atmosphere that stays upbeat without ever feeling formal.",
    chef:
      "The kitchen draws inspiration from Southern comfort traditions and crowd-pleasing restaurant classics, focusing on crisp textures, generous portions, and familiar dishes executed with care.",
    cuisine:
      "Expect approachable comfort food with Southern influence, starter plates that encourage sharing, and menu choices designed to work for quick weekday meals as well as relaxed weekend visits."
  },
  menu: [
    {
      category: "Starters",
      label: "Guest favorites",
      items: [
        {
          name: "Fried Mushrooms",
          description: "Golden-fried mushrooms with house dipping sauce and a crisp finish.",
          price: "$9"
        },
        {
          name: "Fried Green Tomato Chips",
          description: "Thin-cut tomatoes, lightly crisped and served with a bright remoulade.",
          price: "$10"
        },
        {
          name: "Station Sampler",
          description: "A shareable spread of fried bites and signature starters for the table.",
          price: "$16"
        }
      ]
    },
    {
      category: "Kitchen Classics",
      label: "Main plates",
      items: [
        {
          name: "Chicken Tender Plate",
          description: "Hand-breaded tenders with fries, slaw, and your choice of sauce.",
          price: "$14"
        },
        {
          name: "Southern Smash Burger",
          description: "Double-patty burger with caramelized onions, pickles, and station sauce.",
          price: "$15"
        },
        {
          name: "Blackened Chicken Bowl",
          description: "Seasoned chicken over rice, greens, roasted corn, and smoky aioli.",
          price: "$16"
        }
      ]
    },
    {
      category: "Weekend & Brunch",
      label: "Come hungry",
      items: [
        {
          name: "Chicken & Waffles",
          description: "Crisp fried chicken, toasted waffles, warm syrup, and whipped butter.",
          price: "$15"
        },
        {
          name: "Shrimp & Grits",
          description: "Creamy stone-ground grits with sauteed shrimp and savory pan sauce.",
          price: "$18"
        },
        {
          name: "Brioche French Toast",
          description: "Thick-cut brioche, cinnamon cream, seasonal fruit, and maple glaze.",
          price: "$13"
        }
      ]
    }
  ],
  gallery: [
    {
      title: "Dining room atmosphere",
      text: "Warm wood tones, layered lighting, and an energetic neighborhood feel.",
      image:
        "https://cdn2.usarestaurants.info/assets/uploads/721fca48e2212367bf2bc24650fe008d_-united-states-alabama-shelby-county-chelsea-station-31-kitchen-205-677-2158htm.jpg",
      size: "large"
    },
    {
      title: "Signature starters",
      text: "Crisp, shareable plates that lead the table conversation.",
      image:
        "https://cdn2.usarestaurants.info/assets/uploads/0be077c51f351d8c888918a50f9a288b_-united-states-alabama-shelby-county-chelsea-station-31-kitchen-205-677-2158htm.jpg",
      size: "medium"
    },
    {
      title: "Weekend brunch",
      text: "A brighter pace with generous plates and comfort-driven flavors.",
      image:
        "https://cdn2.usarestaurants.info/assets/uploads/ee62ee310aa746fbcf82fb77cc1145c2_-united-states-alabama-shelby-county-chelsea-station-31-kitchen-205-677-2158htm.jpg",
      size: "small"
    },
    {
      title: "Chef-led plating",
      text: "Simple dishes presented with polish and appetite appeal.",
      image:
        "https://cdn2.usarestaurants.info/assets/uploads/067329803d5d23bce97c1c26a44dc9c6_-united-states-alabama-shelby-county-chelsea-station-31-kitchen-205-677-2158htm.jpg",
      size: "small"
    },
    {
      title: "Evening energy",
      text: "A local spot that works for date nights and easy group dinners.",
      image:
        "https://cdn2.usarestaurants.info/assets/uploads/263d10174c7bd0a9e42713b7fabe231e_-united-states-alabama-shelby-county-chelsea-station-31-kitchen-205-677-2158htm.jpg",
      size: "medium"
    }
  ],
  events: [
    {
      badge: "Weekly Special",
      title: "Comfort Plate Thursdays",
      description: "Rotating chef specials, house-made sides, and a midweek reason to grab a booth."
    },
    {
      badge: "Live Music",
      title: "Friday Night Sessions",
      description: "Local performers, late-evening energy, and a room that feels lively without losing its neighborhood warmth."
    },
    {
      badge: "Brunch",
      title: "Sunday Brunch Social",
      description: "Brunch classics, sweeter pours, and easy-going daytime plans for families and friend groups."
    }
  ],
  testimonials: [
    {
      rating: "4.5 stars",
      quote: "A reliable local favorite with food that feels familiar, satisfying, and worth the repeat visit.",
      author: "Inspired by Google reviews"
    },
    {
      rating: "Neighborhood pick",
      quote: "Guests keep calling out the friendly service, comfortable atmosphere, and fried starters that everyone orders.",
      author: "Inspired by recent customer feedback"
    },
    {
      rating: "Worth the stop",
      quote: "It hits the sweet spot between casual and polished, especially for lunch meetups and easy dinners.",
      author: "Inspired by local diner sentiment"
    }
  ],
  socials: [
    { label: "Call Restaurant", href: "tel:+12056772158" },
    { label: "Get Directions", href: "https://www.google.com/maps?q=104%20Chesser%20Dr%2C%20Chelsea%2C%20AL%2035043" },
    { label: "View Menu Section", href: "#menu" }
  ]
};

const heroDescription = document.getElementById("hero-description");
const heroMetrics = document.getElementById("hero-metrics");
const aboutStory = document.getElementById("about-story");
const aboutChef = document.getElementById("about-chef");
const aboutCuisine = document.getElementById("about-cuisine");
const menuCategories = document.getElementById("menu-categories");
const galleryGrid = document.getElementById("gallery-grid");
const eventCards = document.getElementById("event-cards");
const testimonialGrid = document.getElementById("testimonial-grid");
const hoursSummary = document.getElementById("hours-summary");
const contactAddress = document.getElementById("contact-address");
const contactEmail = document.getElementById("contact-email");
const contactHours = document.getElementById("contact-hours");
const footerHours = document.getElementById("footer-hours");
const socialLinks = document.getElementById("social-links");
const heroImageMain = document.getElementById("hero-image-main");
const heroImageAccent = document.getElementById("hero-image-accent");
const heroSpecialty = document.getElementById("hero-specialty");
const reservationForm = document.getElementById("reservation-form");
const formNote = document.getElementById("form-note");
const newsletterForm = document.getElementById("newsletter-form");
const themeToggle = document.getElementById("theme-toggle");
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.getElementById("site-nav");

const applyContent = () => {
  document.title = `${restaurantData.name} | Chelsea, Alabama`;
  document.getElementById("hero-title").textContent = restaurantData.tagline;
  document.getElementById("hero-location").textContent = "Chelsea, Alabama";
  heroDescription.textContent = restaurantData.description;
  aboutStory.textContent = restaurantData.about.story;
  aboutChef.textContent = restaurantData.about.chef;
  aboutCuisine.textContent = restaurantData.about.cuisine;
  hoursSummary.textContent = restaurantData.openingHours.join(" | ");
  contactAddress.innerHTML = "104 Chesser Dr<br>Chelsea, AL 35043";
  contactEmail.textContent = restaurantData.email || "Available by phone and in person";
  contactHours.innerHTML = restaurantData.openingHours.join("<br>");
  footerHours.innerHTML = restaurantData.openingHours.join("<br>");
  heroSpecialty.textContent = restaurantData.specialties[1];

  heroImageMain.style.backgroundImage = `url("${restaurantData.gallery[0].image}")`;
  heroImageAccent.style.backgroundImage = `url("${restaurantData.gallery[1].image}")`;

  heroMetrics.innerHTML = restaurantData.metrics
    .map(
      (metric) => `
        <li class="fade-in">
          <strong>${metric.value}</strong>
          <span>${metric.label}</span>
        </li>
      `
    )
    .join("");

  menuCategories.innerHTML = restaurantData.menu
    .map(
      (category) => `
        <article class="menu-category fade-in">
          <div class="menu-category-header">
            <h3>${category.category}</h3>
            <span>${category.label}</span>
          </div>
          <div class="menu-list">
            ${category.items
              .map(
                (item) => `
                  <div class="menu-item">
                    <div class="menu-item-top">
                      <strong>${item.name}</strong>
                      <em>${item.price}</em>
                    </div>
                    <p>${item.description}</p>
                  </div>
                `
              )
              .join("")}
          </div>
        </article>
      `
    )
    .join("");

  galleryGrid.innerHTML = restaurantData.gallery
    .map(
      (item) => `
        <article class="gallery-card ${item.size} fade-in">
          <div class="gallery-image" style="background-image: url('${item.image}')"></div>
          <div class="gallery-copy">
            <strong>${item.title}</strong>
            <p>${item.text}</p>
          </div>
        </article>
      `
    )
    .join("");

  eventCards.innerHTML = restaurantData.events
    .map(
      (event) => `
        <article class="event-card fade-in">
          <span class="event-badge">${event.badge}</span>
          <h3>${event.title}</h3>
          <p>${event.description}</p>
        </article>
      `
    )
    .join("");

  testimonialGrid.innerHTML = restaurantData.testimonials
    .map(
      (testimonial) => `
        <article class="testimonial-card fade-in">
          <span class="testimonial-rating">${testimonial.rating}</span>
          <blockquote>${testimonial.quote}</blockquote>
          <cite>${testimonial.author}</cite>
        </article>
      `
    )
    .join("");

  socialLinks.innerHTML = restaurantData.socials
    .map(
      (social) => `
        <a href="${social.href}" ${social.href.startsWith("http") ? 'target="_blank" rel="noreferrer"' : ""}>${social.label}</a>
      `
    )
    .join("");
};

const setupTheme = () => {
  const savedTheme = localStorage.getItem("station31-theme");
  const preferredDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = savedTheme || (preferredDark ? "dark" : "light");

  document.body.dataset.theme = theme;
  updateThemeLabel(theme);

  themeToggle?.addEventListener("click", () => {
    const nextTheme = document.body.dataset.theme === "dark" ? "light" : "dark";
    document.body.dataset.theme = nextTheme;
    localStorage.setItem("station31-theme", nextTheme);
    updateThemeLabel(nextTheme);
  });
};

const updateThemeLabel = (theme) => {
  const label = themeToggle?.querySelector(".theme-toggle-label");
  if (label) {
    label.textContent = theme === "dark" ? "Light mode" : "Dark mode";
  }
};

const setupNavigation = () => {
  navToggle?.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("is-open");
      navToggle?.setAttribute("aria-expanded", "false");
    });
  });
};

const setupReservationForm = () => {
  const dateInput = reservationForm?.querySelector('input[name="date"]');
  if (dateInput) {
    dateInput.min = new Date().toISOString().split("T")[0];
  }

  reservationForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(reservationForm);
    const name = formData.get("name");
    const date = formData.get("date");
    const time = formData.get("time");
    const guests = formData.get("guests");

    formNote.textContent = `Thanks, ${name}. Your table request for ${guests} on ${date} at ${time} has been captured for booking integration.`;
    reservationForm.reset();
  });

  newsletterForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = new FormData(newsletterForm).get("newsletterEmail");
    const button = newsletterForm.querySelector("button");
    if (button) {
      button.textContent = "Subscribed";
      button.disabled = true;
    }
    newsletterForm.querySelector("input").value = "";
    setTimeout(() => {
      if (button) {
        button.textContent = "Join";
        button.disabled = false;
      }
    }, 2200);
    console.info(`Newsletter signup captured for ${email}`);
  });
};

const setupRevealAnimations = () => {
  const animatedItems = document.querySelectorAll(".fade-in");
  if (!("IntersectionObserver" in window)) {
    animatedItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  animatedItems.forEach((item) => observer.observe(item));
};

applyContent();
setupTheme();
setupNavigation();
setupReservationForm();
setupRevealAnimations();
