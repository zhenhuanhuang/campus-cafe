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
          </div>
        </div>
      </article>
    </div>`;
}

const menuGrid = document.querySelector("#menuGrid");
if (menuGrid) menuGrid.innerHTML = items.map(cardHTML).join("");
