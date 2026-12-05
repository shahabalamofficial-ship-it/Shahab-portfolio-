const menuButton = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));
document.querySelector("#year").textContent = new Date().getFullYear();

// Local photo preview. This does not upload files to GitHub.
const upload = document.querySelector("#photoUpload");
const gallery = document.querySelector("#userGallery");
upload.addEventListener("change", () => {
  gallery.innerHTML = "";
  [...upload.files].slice(0, 12).forEach(file => {
    if (!file.type.startsWith("image/")) return;
    const image = document.createElement("img");
    image.alt = "Your uploaded hospitality photo preview";
    image.src = URL.createObjectURL(file);
    gallery.appendChild(image);
  });
});
