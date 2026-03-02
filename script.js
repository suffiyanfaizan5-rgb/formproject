const form = document.getElementById("contactForm");
const modal = document.getElementById("successModal");
const closeModal = document.getElementById("closeModal");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    modal.style.display = "flex";

    form.reset();
});

closeModal.addEventListener("click", function() {
    modal.style.display = "none";
});