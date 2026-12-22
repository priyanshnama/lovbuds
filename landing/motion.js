// Sections fade up as they scroll into view. Nothing is hidden unless this
// script runs, and it does nothing for people who ask for reduced motion.
if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("in");
      observer.unobserve(entry.target);
    }
  }, { rootMargin: "0px 0px -10% 0px" });

  for (const element of document.querySelectorAll(".block > h2, .block > p, .block .grid > li, .safety > li, .panel > .btn")) {
    // Items in a row arrive one after another.
    element.style.transitionDelay = `${[...element.parentElement.children].indexOf(element) % 4 * 60}ms`;
    element.classList.add("reveal");
    observer.observe(element);
  }
}
