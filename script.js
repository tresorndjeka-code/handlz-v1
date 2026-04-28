document.querySelectorAll(".btn").forEach(btn => {
  btn.addEventListener("click", () => {
    btn.style.opacity = "0.7";

    setTimeout(() => {
      btn.style.opacity = "1";
    }, 150);
  });
});