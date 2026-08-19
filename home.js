    document.addEventListener("DOMContentLoaded", function () {
        const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
            entry.target.classList.add("show");
            }
        });
        }, { threshold: 0.1 });

        const founderSection = document.querySelector("#founder-section");
        if (founderSection) observer.observe(founderSection);
    });

    document.addEventListener("DOMContentLoaded", function () {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("scroll-show");
                observer.unobserve(entry.target);
            }
        });
        }, { threshold: 0.1 });

        document.querySelectorAll('.scroll-hidden').forEach(section => {
            observer.observe(section);
        });
    });