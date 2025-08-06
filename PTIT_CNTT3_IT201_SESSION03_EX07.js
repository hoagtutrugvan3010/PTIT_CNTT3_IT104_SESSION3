
var input = "banana";
var output = "";
for (var i = 0; i < input.length; i++) {
    var char = input[i];
    if (!output.includes(char)) {
        output += char;
    }
}
console.log("Input: ".concat(input));
console.log("Output: ".concat(output));