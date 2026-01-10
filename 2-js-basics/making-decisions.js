// same as python besides the strict equality ===
// '1' == 1 => true
// '1' === 1 => false

// !== gives the not with strict equality:
// 1 !== '1' => true
// 1 !== 1 => false

// ---- statements ----

if (1 == 1) {
    //do something
}

if (1 == 2) {
    console.log('nope');
} else {
    console.log('foobar!')
}

// switch:
switch (input) {
    case 1:
        console.log("wow, its 1");
        break;
    case 2:
        console.log("Oh, its 2...");
        break;
    default:
        console.log("Well, didnt find the right number");
        break;
}


// ternary expression:

let variable = condition ? 'if true' : 'if false';
let rest = 45 % 6 ? 'Yes, rest' : 'No, no rest';
