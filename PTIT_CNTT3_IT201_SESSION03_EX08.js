
function toNumber(value) {
    var num = typeof value === "number" ? value : Number(value);
    return isNaN(num) ? null : num;
}
function add(a, b) {
    var numA = toNumber(a);
    var numB = toNumber(b);
    if (numA === null || numB === null) {
        return "Input không hợp lệ!";
    }
    return numA + numB;
}
function subtract(a, b) {
    var numA = toNumber(a);
    var numB = toNumber(b);
    if (numA === null || numB === null) {
        return "Input không hợp lệ!";
    }
    return numA - numB;
}
function multiply(a, b) {
    var numA = toNumber(a);
    var numB = toNumber(b);
    if (numA === null || numB === null) {
        return "Input không hợp lệ!";
    }
    return numA * numB;
}
function divide(a, b) {
    var numA = toNumber(a);
    var numB = toNumber(b);
    if (numA === null || numB === null) {
        return "Input không hợp lệ!";
    }
    if (numB === 0) {
        return "Không thể chia cho 0!";
    }
    return numA / numB;
}
console.log("Cộng:", add("10", 5)); 
console.log("Trừ:", subtract(20, "3")); 
console.log("Nhân:", multiply("4", "2"));
console.log("Chia:", divide("20", "4")); 
console.log("Chia (sai):", divide(10, "abc")); 
console.log("Chia 0:", divide(10, 0));