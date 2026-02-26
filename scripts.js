function exportPDF() {

    const element = document.querySelector(".cv");

    if (!element || typeof html2pdf === "undefined") {
        return;
    }

    const options = {
        margin: 0,
        filename: "CV-Tomas-Zacarias.pdf",
        image: { type: 'jpeg', quality: 1 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    html2pdf().set(options).from(element).save();
}

document.addEventListener("DOMContentLoaded", () => {
    const sections = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.15,
        }
    );

    sections.forEach((section) => observer.observe(section));

    const skillBars = document.querySelectorAll(".skill");
    skillBars.forEach((skill) => {
        const fill = skill.querySelector(".bar-fill");
        const level = getComputedStyle(skill).getPropertyValue("--level").trim();

        if (fill && level) {
            requestAnimationFrame(() => {
                fill.style.width = level;
            });
        }
    });
});