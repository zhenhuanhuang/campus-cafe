const themeBtn = document.querySelector("#themeBtn");
const savedCount = document.querySelector("#savedCount");
const menuGrid = document.querySelector("#menuGrid");
const savedIds = [];

// Apply the theme and keep its control in sync.
function setTheme(isDark) {
  document.documentElement.setAttribute("data-bs-theme", isDark ? "dark" : "light");
  themeBtn.textContent = isDark ? "Light mode" : "Dark mode";
  themeBtn.setAttribute("aria-pressed", isDark);
}

themeBtn.addEventListener("click", () => {
  setTheme(document.documentElement.getAttribute("data-bs-theme") !== "dark");
});

// Format a menu price in Canadian dollars.
function priceLabel(price) {
  return price === 0 ? "Free" : "$" + price.toFixed(2);
}

// Build card markup from the trusted, local menu data.
function cardHTML(item) {
  return `
    <div class="col-12 md:col-6 lg:col-4">
      <article class="card menu-card h-100">
        <img class="menu-image" src="${item.image}" alt="${item.alt}" width="400" height="400" loading="lazy">
        <div class="card-body d-flex flex-column">
          <p class="eyebrow">${item.category} · ${priceLabel(item.price)}</p>
          <h3 class="card-title">${item.title}</h3>
          <p>${item.description}</p>
          <div class="card-actions mt-auto">
            <a class="btn-solid theme-primary" href="detail.html?item=${item.id}" aria-label="Details for ${item.title}">Details</a>
            <button type="button" class="btn-subtle theme-secondary save-btn" data-id="${item.id}" aria-pressed="false">Save</button>
          </div>
        </div>
      </article>
    </div>`;
}

if (menuGrid) {
  menuGrid.innerHTML = items.map(cardHTML).join("");
  menuGrid.addEventListener("click", event => {
    const button = event.target.closest(".save-btn");
    if (!button) return;
    const id = button.dataset.id;
    const isSaved = button.classList.toggle("is-saved");
    if (isSaved) {
      savedIds.push(id);
    } else {
      savedIds.splice(savedIds.indexOf(id), 1);
    }
    button.textContent = isSaved ? "Saved" : "Save";
    button.setAttribute("aria-pressed", isSaved);
    savedCount.textContent = savedIds.length;
  });
}

// Fill the detail page with the selected item or the first item by default.
function showDetails() {
  const id = new URLSearchParams(window.location.search).get("item");
  const matches = items.filter(item => item.id === id);
  const item = matches.length > 0 ? matches[0] : items[0];
  const image = document.querySelector("#itemImage");
  image.src = item.image;
  image.alt = item.alt;
  document.querySelector("#itemTitle").textContent = item.title;
  document.querySelector("#itemLead").textContent = item.description;
  document.querySelector("#itemOverview").textContent = item.serving;
  document.querySelector("#itemCategory").textContent = item.category;
  document.querySelector("#itemPrice").textContent = priceLabel(item.price);
  document.querySelector("#itemIngredients").textContent = item.ingredients;
  const servingInfo = document.querySelector("#servingInfo");
  servingInfo.textContent = "This item is part of the " + item.category.toLowerCase() +
    " menu. Visit the contact page to ask about substitutions.";
  const button = document.querySelector("#readBtn");
  button.addEventListener("click", () => {
    servingInfo.hidden = !servingInfo.hidden;
    button.setAttribute("aria-expanded", !servingInfo.hidden);
    button.textContent = servingInfo.hidden ? "Read more" : "Show less";
  });
}

if (document.querySelector("#itemTitle")) showDetails();

const form = document.querySelector("#contactForm");
if (form) {
  const message = document.querySelector("#message");
  const messageCount = document.querySelector("#messageCount");
  const status = document.querySelector("#formStatus");

  // Update the character counter after typing or resetting the form.
  function updateCount() {
    messageCount.textContent = `${message.value.length} / ${message.maxLength} characters`;
  }

  message.addEventListener("input", updateCount);
  form.addEventListener("input", () => {
    status.textContent = "";
  });
  form.addEventListener("submit", event => {
    event.preventDefault();
    const name = document.querySelector("#firstName").value;
    status.textContent = `Thanks, ${name}! Your form passed validation. This demo did not send a message.`;
    form.reset();
    updateCount();
  });
}
