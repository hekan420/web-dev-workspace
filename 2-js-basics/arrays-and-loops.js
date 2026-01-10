// very similar to python it seems

let anArray = [];
let animals = ['Beaver', 'Dolphin', 'Socko'];

// to get by index:
animals[1]

// but how slice??

animals[2] = 'Horse'

animals[3] = 'Gopher'
// or

animals.push('Fish')
// push is like append in python

// to slice:
animals.slice(1, 3)
// does not include object with end as index
// empty is last, -1 is second last (technically last 
// index, but then not included?)

// to get last item indexed out:
animals.at(-1)

// ---- loops ----

for (let i = 0; i < animals.length; i++) {
    console.log(animals[i])
}

let i = 0
while (i < 17) {
    i++;
    i = i*i
    console.log(i)
}

do {
    //something
}
while (!done)

// forEach:
animals.forEach((animal) => console.log(animal + " is a cool animal"));

// for-of:
for (const animal of animals) {
    console.log(animal)
}

// map:
animals.map((animal) => 'The ' + animal)
// adds The in front of each, does not mutate. 
