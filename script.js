const planetData = {
  mercury: { color: "#b6b6b6", glow: "rgba(200,200,200,0.4)" },
  venus: { color: "#e6b566", glow: "rgba(230,181,102,0.4)" },
  earth: { color: "#3fa7d6", glow: "rgba(63,167,214,0.4)" },
  mars: { color: "#d94b2b", glow: "rgba(217,75,43,0.4)" },
  jupiter: { color: "#f7a34b", glow: "rgba(247,163,75,0.4)" },
  saturn: { color: "#d8c278", glow: "rgba(216,194,120,0.4)" },
  uranus: { color: "#67d2d1", glow: "rgba(103,210,209,0.4)" },
  neptune: { color: "#4971d0", glow: "rgba(73,113,208,0.4)" },
};

const planetName = document.getElementById("planetName");
const planetGlow = document.querySelector(".planet_glow");
const menuItems = document.querySelectorAll(".planet_menu li");

menuItems.forEach((item) => {
  item.addEventListener("click", () => {
    menuItems.forEach((i) => i.classList.remove("active"));
    item.classList.add("active");

    const planet = planetData[item.dataset.planet];
    planetName.textContent = item.textContent.toUpperCase();
    planetGlow.style.background = `radial-gradient(circle, ${planet.color}, transparent)`;
    planetGlow.style.boxShadow = `0 0 100px 40px ${planet.glow}`;
  });
});
