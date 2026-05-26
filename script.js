document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.menu-btn');
    const sections = document.querySelectorAll('.content-section');
    const faseItems = document.querySelectorAll('.fase-item');
    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');

    let currentIndex = 0;

    function showSection(index) {
        sections.forEach(s => s.classList.remove('active'));
        buttons.forEach(b => b.classList.remove('active'));
        faseItems.forEach(f => f.classList.remove('active'));

        sections[index].classList.add('active');
        buttons[index].classList.add('active');
        faseItems[index].classList.add('active');

        currentIndex = index;
        updateNavButtons();
    }

    function updateNavButtons() {
        btnPrev.disabled = currentIndex === 0;
        btnNext.disabled = currentIndex === sections.length - 1;
    }

    // Click en menú izquierdo
    buttons.forEach((button, index) => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            showSection(index);
        });
    });

    // Click en fases del lado derecho
    faseItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            showSection(index);
        });
    });

    // Navegación Anterior / Siguiente
    btnPrev.addEventListener('click', () => {
        if (currentIndex > 0) showSection(currentIndex - 1);
    });

    btnNext.addEventListener('click', () => {
        if (currentIndex < sections.length - 1) showSection(currentIndex + 1);
    });

    // Teclas de flecha
    document.addEventListener('keydown', (e) => {
        if (e.key === "ArrowRight") {
            if (currentIndex < sections.length - 1) showSection(currentIndex + 1);
        }
        if (e.key === "ArrowLeft") {
            if (currentIndex > 0) showSection(currentIndex - 1);
        }
    });

    // Inicializar
    showSection(0);
});