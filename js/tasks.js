function wallArea(length, width, height) {
    return 2 * (length + width) * height;
}

function rollCount(area, length, width) {
    const quantity = area / (length * width);
    return Math.ceil(Number(quantity.toFixed(12)));
}

function paintVolume(area, rate) {
    return area * rate;
}

function speedPenalty(speed) {
    const excess = speed - 90;

    if (excess <= 0) return "Скорость автомобиля допустима на данном участке";
    if (excess < 20) return "Скорость превышена. Штраф по условию не предусмотрен.";
    if (excess < 40) return "500 ₽";
    if (excess < 60) return "1 500 ₽";
    if (excess < 80) return "2 500 ₽ или лишение прав на 4 месяца";
    return "5 000 ₽ или лишение прав на полгода";
}

function generateResults(count) {
    const results = [];
    for (let i = 0; i < count; i++) {
        results.push(Math.floor(Math.random() * 26));
    }
    return results;
}

function grade(repetitions) {
    if (repetitions >= 16) return 5;
    if (repetitions >= 14) return 4;
    if (repetitions >= 12) return 3;
    return 2;
}

function longestWord(sentence) {
    const words = sentence.match(/[\p{L}\p{N}]+/gu) || [];
    let longest = "";
    for (const word of words) {
        if (word.length > longest.length) longest = word;
    }
    return longest;
}

function validPassword(password) {
    const length = Array.from(password).length;
    return length >= 6 && length <= 12 &&
        /[a-z]/.test(password) && /[A-Z]/.test(password) &&
        /[0-9]/.test(password) && /[\p{P}\p{S}]/u.test(password);
}
