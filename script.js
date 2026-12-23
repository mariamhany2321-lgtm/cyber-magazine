const pages = document.querySelectorAll(".mag-page");
let currentPage = 0;

function showPage(index) {
    if (index < 0 || index >= pages.length) return;

    currentPage = index;

    pages.forEach((page, i) => {
        page.classList.toggle("active", i === index);
    });

    document.getElementById("pageIndicator").textContent =
        (index + 1) + " / " + pages.length;

    document.getElementById("prevBtn").disabled = index === 0;
    document.getElementById("nextBtn").disabled =
        index === pages.length - 1;

    document.querySelectorAll(".dot").forEach((dot, i) => {
        dot.classList.toggle("active", i === index);
    });
}

function changePage(direction) {
    showPage(currentPage + direction);
}

const dotsContainer = document.getElementById("dots");

pages.forEach((page, index) => {
    const dot = document.createElement("span");
    dot.className = "dot";
    dot.onclick = () => showPage(index);
    dotsContainer.appendChild(dot);
});

showPage(0);