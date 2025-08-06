
function capitalize(str) {
    if (str.length === 0)
        return "";
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}
var firstName = "john";
var lastName = "doe";
firstName = capitalize(firstName);
lastName = capitalize(lastName);
var fullName = "".concat(firstName, " ").concat(lastName);
console.log(fullName); 