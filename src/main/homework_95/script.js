document.addEventListener("DOMContentLoaded", function() {

    const btnTitle = document.getElementById("btnTitle");
    const btnStyle = document.getElementById("btnStyle");
    const btnDesc = document.getElementById("btnDesc");
    const btnZoom = document.getElementById("btnZoom");

    const title = document.getElementById("title");
    const imageBox = document.getElementById("imageBox");
    const description = document.getElementById("description");

    // Змінити заголовок
    btnTitle.addEventListener("click", () => {
        title.textContent = "Заголовок змінено!";
    });

    // Перемкнути стиль зображення
    btnStyle.addEventListener("click", () => {
        if (imageBox.classList.contains("rounded-style")) {
            imageBox.classList.remove("rounded-style");
            imageBox.classList.add("circle-style");
        } else if (imageBox.classList.contains("circle-style")) {
            imageBox.classList.remove("circle-style");
        } else {
            imageBox.classList.add("rounded-style");
        }
    });

    // Оновити опис
    btnDesc.addEventListener("click", () => {
        description.textContent = "Опис оновлено через JS!";
    });

    // Зум зображення
    btnZoom.addEventListener("click", () => {
        const currentWidth = imageBox.offsetWidth;
        const currentHeight = imageBox.offsetHeight;

        // Якщо 300 → збільшуємо до 350
        if (currentWidth === 300 && currentHeight === 300) {
            imageBox.style.width = "350px";
            imageBox.style.height = "350px";
            imageBox.textContent = "350 × 350";
        } else {
            // Якщо вже збільшене, повертаємо назад
            imageBox.style.width = "300px";
            imageBox.style.height = "300px";
            imageBox.textContent = "300 × 300";
        }
    });

});