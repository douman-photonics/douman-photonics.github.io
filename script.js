
document.addEventListener("DOMContentLoaded", () => {

  // Navigation
  document.querySelectorAll(".navigation a").forEach(link => {
    link.addEventListener("click", () => {
      document.querySelectorAll(".navigation a").forEach(item => {
        item.classList.remove("active");
      });

      link.classList.add("active");
    });
  });

  // Lightbox elements
  const lightbox = document.getElementById("imageLightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const closeButton = document.getElementById("lightboxClose");

  if (!lightbox || !lightboxImage || !closeButton) return;

  // Open image
  document.addEventListener("click", event => {
    const image = event.target.closest(".zoomable-image");

    if (!image) return;

    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
  });

  // Close image
  function closeLightbox() {
    lightbox.classList.remove("active");
    lightboxImage.src = "";
    document.body.style.overflow = "";
  }

  closeButton.addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeLightbox();
    }
  });

});
