// Питаємо чи користувач готовий
const isReady = confirm("Ви готові до гри?");

if (isReady) {
    const target = Math.floor(Math.random() * 10);
    let guess;

    while (true) {
        guess = parseInt(prompt("Вгадай число від 0 до 9:"));

        if (isNaN(guess)) {
            alert("Введи число!");
            continue;
        }

        if (guess < target) {
            alert("Більше");
        } else if (guess > target) {
            alert("Менше");
        } else {
            alert("🎉 Вгадав!");
            break;
        }
    }

} else {
    alert("Гру скасовано");
}