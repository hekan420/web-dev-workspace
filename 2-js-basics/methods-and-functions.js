// Functions have the form:
function aFunction() {
    //do something
}
// camelCase in js

function printParam(param) {
    console.log("Param: " + param)
}

// returnung is same as python:
// return variable;

// anonymous functions:

console.log(function() {
    let a = 5+14 + "hei";
    return a;
}())

// fat arrow (lambda?)

console.log(() => {
    return (17*2);
}());