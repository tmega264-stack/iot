const anchors = document.querySelectorAll('a[href^="#"]');

anchors.forEach(a => {
  a.addEventListener("click", (e) => {
    const id = a.getAttribute("href");
    const target = document.querySelector(id);
    if (!target) return;

    e.preventDefault();

    a.style.transform = "scale(0.98)";
    setTimeout(() => a.style.transform = "", 160);

    const y = target.getBoundingClientRect().top + window.pageYOffset - 90;
    window.scrollTo({ top: y, behavior: "smooth" });
  });
});
