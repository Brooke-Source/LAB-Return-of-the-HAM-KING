function toggleMenu() {
  const nav = document.getElementById('navLinks');
  nav.classList.toggle('show');
}

document.addEventListener('click', function (e) {
  const nav = document.getElementById('navLinks');
  const hamburger = document.querySelector('.hamburger');

  if (nav.classList.contains('show') &&
      !nav.contains(e.target) &&
      !hamburger.contains(e.target)) {
    nav.classList.remove('show');
  }
});

const departments = ["Produce", "Bread", "Dairy", "Meat", "Seafood", "Drinks", "Deli", "Frozen"];
const onSale = ["Dairy", "Bread", "Meat", "Drinks", "Frozen"];
const adSections = document.getElementById("ad-sections");

function createDepartmentSection(dept) {
  const section = document.createElement("section");
  section.id = dept;

  const heading = document.createElement("h2");
  heading.textContent = `${dept} Weekly Ad`;

  const container = document.createElement("div");
  container.className = "ad-container";

  section.appendChild(heading);
  section.appendChild(container);
  adSections.appendChild(section);
}

departments.forEach(createDepartmentSection);

fetch('saleItems.json')
  .then(response => response.json())
  .then(data => {
    const grouped = {};
    data.forEach(item => {
      if (!grouped[item.department]) {
        grouped[item.department] = [];
      }
      grouped[item.department].push(item);
    });

    departments.forEach(dept => {
      const section = document.getElementById(dept);
      if (!section) return;

      const container = section.querySelector(".ad-container");

      if (grouped[dept]) {
        grouped[dept].forEach(item => {
          const card = document.createElement("div");
          card.className = "sale-card";

          card.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="sale-image" />
            <h3>${item.name}</h3>
            <p><strong>Regular:</strong> ${item.regularPrice}</p>
            <p><strong>Sale:</strong> ${item.salePrice}</p>
            <p>${item.description}</p>
          `;

          container.appendChild(card);
        });
} else {
  const video = document.createElement("video");
  video.src = "highhog.mp4";
  video.autoplay = true;
  video.muted = true;
  video.loop = true;
  video.width = 300;
 
  
  

  container.appendChild(video);
}
    });
  });