const forms = document.querySelectorAll("form");
const tabs = document.querySelectorAll("nav button");
const output = document.querySelector("output");
const details = document.querySelector("details");
const repair = document.querySelector("#repair");
const paper = document.querySelector("#paper");
const paint = document.querySelector("#paint");

function showResult(title, description) {
    const heading = document.createElement("strong");
    heading.textContent = title;
    output.replaceChildren(heading, description);
}

function format(number, digits = 2) {
    return number.toLocaleString("ru-RU", { maximumFractionDigits: digits });
}

function calculateRepair() {
    const fields = repair.elements;
    const area = wallArea(fields.lengthRoom.valueAsNumber, fields.widthRoom.valueAsNumber,
        fields.heightRoom.valueAsNumber);
    let quantity;
    let price;
    let unit;

    if (fields.material.value === "paper") {
        quantity = rollCount(area, fields.rollLength.valueAsNumber, fields.rollWidth.valueAsNumber);
        price = fields.rollPrice.valueAsNumber;
        unit = "Рулонов";
    } else {
        quantity = paintVolume(area, fields.rate.valueAsNumber);
        price = fields.literPrice.valueAsNumber;
        unit = "Литров";
    }

    showResult(format(quantity * price) + " ₽",
        unit + ": " + format(quantity, 9) + " · Стены: " + format(area, 6) + " м²");
}

function showGroup(count) {
    const results = generateResults(count);
    const totals = [0, 0, 0, 0, 0, 0];
    const list = document.querySelector("ol");
    list.replaceChildren();

    for (const result of results) {
        const mark = grade(result);
        totals[mark]++;
        const item = document.createElement("li");
        item.textContent = result + " раз — оценка " + mark;
        list.append(item);
    }

    showResult("Сдали " + (count - totals[2]) + " из " + count,
        "На 3: " + totals[3] + " · На 4: " + totals[4] + " · На 5: " + totals[5] +
        "\nНе сдали: " + totals[2] + "\nМинимум: " + Math.min(...results) +
        " · Максимум: " + Math.max(...results));
    details.hidden = false;
}

function clearResult() {
    details.hidden = true;
    details.open = false;
    output.textContent = "Заполните поля и нажмите кнопку.";
}

function solve(form) {
    switch (form.id) {
        case "repair":
            calculateRepair();
            break;
        case "speed":
            showResult(speedPenalty(form.elements.velocity.valueAsNumber), "По условию задания");
            break;
        case "group":
            showGroup(form.elements.count.valueAsNumber);
            break;
        case "words":
            const word = longestWord(form.querySelector("textarea").value);
            showResult(word || "Слова не найдены", word ? "Длина: " + word.length : "");
            break;
        case "password":
            const valid = validPassword(form.querySelector("input").value);
            showResult(valid ? "True" : "False", valid ? "Все условия выполнены" : "Проверьте требования");
            break;
    }
}

repair.addEventListener("change", function (event) {
    if (event.target.name !== "material") return;
    const usePaint = repair.elements.material.value === "paint";
    paper.hidden = paper.disabled = usePaint;
    paint.hidden = paint.disabled = !usePaint;
    if (repair.checkValidity()) calculateRepair();
});

forms.forEach(function (form, index) {
    form.addEventListener("input", clearResult);
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        solve(form);
    });

    tabs[index].addEventListener("click", function () {
        forms.forEach(function (section, position) {
            section.hidden = index !== position;
            tabs[position].setAttribute("aria-pressed", String(index === position));
        });
        document.querySelector("aside b").textContent = "0" + (index + 1) + " / 05";
        document.querySelector("img").hidden = index !== 0;
        clearResult();
        if (index === 0 && repair.checkValidity()) calculateRepair();
    });
});

calculateRepair();
