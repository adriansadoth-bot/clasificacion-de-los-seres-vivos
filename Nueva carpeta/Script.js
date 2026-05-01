/**
 * 'Crear Aplicaciones WEB' - Motor de Lección Interactiva
 * Mantenibilidad: Funciones modulares y manejo de estado.
 */

let state = {
    currentSlide: 1,
    totalSlides: 8,
    badges: ["Observador", "Explorador", "Taxónomo Jr.", "Maestro Biólogo"]
};

function updateApp() {
    // Visibilidad
    document.querySelectorAll('.slide').forEach(s => s.classList.remove('active'));
    document.getElementById(`slide-${state.currentSlide}`).classList.add('active');

    // Progreso
    const progress = ((state.currentSlide - 1) / (state.totalSlides - 1)) * 100;
    document.getElementById('progressBar').style.width = `${progress}%`;
    document.getElementById('slideIndicator').innerText = `${state.currentSlide} / ${state.totalSlides}`;

    // Insignias (Gamificación)
    const badgeIndex = Math.floor((state.currentSlide / state.totalSlides) * (state.badges.length - 1));
    document.getElementById('badgeDisplay').innerText = `Nivel: ${state.badges[badgeIndex]}`;

    // Estado botones
    document.getElementById('prevBtn').disabled = state.currentSlide === 1;
    document.getElementById('nextBtn').innerText = state.currentSlide === state.totalSlides ? "Finalizar" : "Siguiente";
}

function nextSlide() {
    if (state.currentSlide < state.totalSlides) {
        state.currentSlide++;
        updateApp();
    }
}

function prevSlide() {
    if (state.currentSlide > 1) {
        state.currentSlide--;
        updateApp();
    }
}

// --- Sistema de Dinámica Lúdica (Drag & Drop) ---
function allowDrop(ev) {
    ev.preventDefault();
}

function drag(ev) {
    ev.dataTransfer.setData("text", ev.target.id);
}

function drop(ev) {
    ev.preventDefault();
    const data = ev.dataTransfer.getData("text");
    const element = document.getElementById(data);
    const chest = ev.target;
    
    if (chest.dataset.type === element.dataset.target) {
        chest.appendChild(element);
        element.style.background = "#4caf50";
        element.draggable = false;
        showMessage("¡Excelente! Clasificación correcta.", "green");
    } else {
        showMessage("¡Ups! Revisa las características del reino.", "red");
    }
}

function showMessage(msg, color) {
    const m = document.getElementById('gameMessage');
    m.innerText = msg;
    m.style.color = color;
    setTimeout(() => m.innerText = "", 3000);
}

// Accesibilidad de teclado
document.addEventListener('keydown', (e) => {
    if (e.key === "ArrowRight") nextSlide();
    if (e.key === "ArrowLeft") prevSlide();
});

window.onload = updateApp;