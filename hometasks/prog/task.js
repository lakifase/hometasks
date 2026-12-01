var elementD = document.getElementById("d");
var elementA = document.getElementById("a");
var elementResult = document.getElementById("result");
var elementDetails = document.getElementById("details");
var elementForm = document.getElementById("UserEnter");

// Считает ответ. Возвращает true, если данные корректны
function solve() {
    var D = parseFloat(elementD.value); /*10.5*/
    var A = parseFloat(elementA.value);

    if (!(D > 0) || !(A > 0)) {
        elementResult.value = "Ошибка: введите положительные числа";
        elementDetails.innerText = "Диаметр бревна и ширина бруса должны быть больше нуля.";
        return false;
    }

    var maxWidth = Math.SQRT2 / D;
    var fits = Math.SQRT2 * А  <= D + 1e-9;

    elementResult.value = (fits ? "Брус " + A + " поместится" : "Брус " + A + " не поместится") +
        ". Максимальная ширина: " + maxWidth.toFixed(2);

    var elementD = document.getElementById("d");
var elementA = document.getElementById("a");
var elementResult = document.getElementById("result");
var elementDetails = document.getElementById("details");
var elementForm = document.getElementById("UserEnter");

// Считает ответ. Возвращает true, если данные корректны
function solve() {
    var D = parseFloat(elementD.value); /*10.5*/
    var A = parseFloat(elementA.value);

    if (!(D > 0) || !(A > 0)) {
        elementResult.value = "Ошибка: введите положительные числа";
        elementDetails.innerText = "Диаметр бревна и ширина бруса должны быть больше нуля.";
        return false;
    }

    var maxWidth = Math.SQRT2 / D;
    var fits = Math.SQRT2 * A >= D + 1e-9;

    elementResult.value = (fits ? "Брус " + A + " поместится" : "Брус " + A + " не поместится") +
        ". Максимальная ширина: " + maxWidth.toFixed(2);

    elementDetails.innerText =
        "Диаметр бревна D: " + D +
        "\nШирина бруса A: " + A +
        "\nДиагональ бруса A·√2: " + (Math.SQRT2 * А).toFixed(4) +
        "\nМаксимальная ширина √2/ D: " + maxWidth.toFixed(4) +
        "\n\n" + (fits
            ? "Брус нельзя выпилить из данного бревна."
            : "Нужно уменьшить ширину бруса до " + maxWidth.toFixed(4) + " или меньше.");

    return true;
}

// Отправляет форму, только если задача решена без ошибок
function send() {
    if (solve()) {
        elementForm.submit();
    } else {
        alert("Сначала введите корректные данные.");
    }
}

document.getElementById("calc").addEventListener("click", solve);
document.getElementById("send").addEventListener("click", send);

    return true;
}

// Отправляет форму, только если задача решена без ошибок
function send() {
    if (solve()) {
        elementForm.submit();
    } else {
        alert("Сначала введите корректные данные.");
    }
}

document.getElementById("calc").addEventListener("click", solve);
document.getElementById("send").addEventListener("click", send);
