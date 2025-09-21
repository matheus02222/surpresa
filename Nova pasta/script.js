document.addEventListener("DOMContentLoaded", () => {
  const carousel = document.getElementById("carousel");
  const slides = Array.from(carousel.getElementsByClassName("slide"));
  const prevBtn = document.getElementById("prev");
  const nextBtn = document.getElementById("next");
  const audioPlayer = document.getElementById("audioPlayer");
  const trackTitle = document.getElementById("trackTitle");

  let current = 0;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.remove("active", "prev");
      if (i === index) slide.classList.add("active");
      if (i === current) slide.classList.add("prev");
    });
    current = index;

    // Música associada
    const audioSrc = slides[index].dataset.audio;
    audioPlayer.src = audioSrc;
    audioPlayer.play();

    // Nome da música (só exibe o nome do arquivo)
    trackTitle.textContent = audioSrc.split("/").pop();
  }

  prevBtn.addEventListener("click", () => {
    let newIndex = (current - 1 + slides.length) % slides.length;
    showSlide(newIndex);
  });

  nextBtn.addEventListener("click", () => {
    let newIndex = (current + 1) % slides.length;
    showSlide(newIndex);
  });

  // Inicia no primeiro slide
  showSlide(0);
});
