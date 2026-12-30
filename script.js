const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => nav.classList.toggle("open"));
document.querySelectorAll("[data-message]").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    alert(link.dataset.message);
  });
});
