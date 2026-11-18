// Ждем полной загрузки страницы
document.addEventListener("DOMContentLoaded", function () {
    const searchPodcastBtn = document.getElementById("searchPodcastBtn");
    const yandexSearchBtn = document.getElementById("yandexSearchBtn");
    const playBtn = document.getElementById("playBtn");
    const soundscapeBtn = document.getElementById("soundscapeBtn");

    // 1. Переход в Google по клику на кнопку type="button"
    searchPodcastBtn.addEventListener("click", function () {
        const query = encodeURIComponent("Подкаст Смена адреса эмиграция в Россию");
        window.open("https://www.google.com/search?q=" + query, "_blank");
    });

    // 2. Переход в Яндекс по клику на кнопку type="button"
    yandexSearchBtn.addEventListener("click", function () {
        const query = encodeURIComponent("Подкаст Смена адреса");
        window.open("https://ya.ru/search/?text=" + query, "_blank");
    });

    // Имитация переключателя для кнопок плеера
    let isPlaying = false;
    playBtn.addEventListener("click", function () {
        isPlaying = !isPlaying;
        playBtn.textContent = isPlaying ? "⏸ Пауза" : "▶ Слушать выпуск";
    });

    soundscapeBtn.addEventListener("click", function () {
        alert("Запуск звуковой картины: колокольный звон, перебор балалайки, хруст снега и шум берез.");
    });
});