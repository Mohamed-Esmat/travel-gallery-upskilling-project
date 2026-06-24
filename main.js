// Initialize AOS
document.addEventListener("DOMContentLoaded", () => {
  // Initialize AOS
  AOS.init({
    duration: 700,
    offset: 100,
  });
  const gallery = {
    modal: document.querySelector(".modal"),
    modalImage: document.querySelector(".modal-image"),
    modalCaption: document.querySelector(".modal-caption"),
    closeButton: document.querySelector(".close-button"),
    prevButton: document.querySelector(".prev-button"),
    nextButton: document.querySelector(".next-button"),
    galleryItems: document.querySelectorAll(".gallery-item"),
    currentIndex: 0,

    init() {
      this.setupEventListeners();
    },

    setupEventListeners() {
      // Add click listeners to gallery items
      this.galleryItems.forEach((item, index) => {
        item.addEventListener("click", () => {
          this.currentIndex = index;
          this.openModal(item);
        });
      });

      // Close modal when clicking close button or outside the image
      this.closeButton.addEventListener("click", () => this.closeModal());
      this.modal.addEventListener("click", (e) => {
        if (e.target === this.modal) {
          this.closeModal();
        }
      });

      // Navigation buttons
      this.prevButton.addEventListener("click", () => this.showPrevImage());
      this.nextButton.addEventListener("click", () => this.showNextImage());

      // Keyboard navigation
      document.addEventListener("keydown", (e) => {
        if (!this.modal.classList.contains("active")) return;

        switch (e.key) {
          case "Escape":
            this.closeModal();
            break;
          case "ArrowLeft":
            this.showPrevImage();
            break;
          case "ArrowRight":
            this.showNextImage();
            break;
        }
      });
    },

    openModal(item) {
      const img = item.querySelector("img");
      const caption = item.querySelector(".caption");
      const title = caption.querySelector("h3").textContent;
      const description = caption.querySelector("p").textContent;

      this.modalImage.src = img.src;
      this.modalImage.alt = img.alt;
      this.modalCaption.innerHTML = `<h3 class=''>${title}</h3><p>${description}</p>`;
      this.modal.classList.add("active");
    },

    closeModal() {
      this.modal.classList.remove("active");
    },

    showPrevImage() {
      this.currentIndex =
        (this.currentIndex - 1 + this.galleryItems.length) %
        this.galleryItems.length;
      this.openModal(this.galleryItems[this.currentIndex]);
    },

    showNextImage() {
      this.currentIndex = (this.currentIndex + 1) % this.galleryItems.length;
      this.openModal(this.galleryItems[this.currentIndex]);
    },
  };

  gallery.init();
});
