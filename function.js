// function greet() {
//     console.log('Hello World!')
// }

// greet();

// function identity(name){
//     return name;
// }

// console.log(identity('Alice'));
// console.log(identity('James'));

// function add (a,b){
//     return a + b;
// }

// console.log (add(2, 3))

// write a function that squares a number

// function square(num) {
//     return num ** 2;
// }

// console.log(square(4));

// types of functions 
// inbuilt functions : created by js itself 
// custom functions : the ones we create ourself to solve a particular problem
// fat arrow functions : Is a modern way of creating function
// square = (num) => Math.pow(num, 2)
// cover function : without a name that is they are dependent
// Template literal : Is also for concatenation 

// assignmEnt : write a function that calculates area of a circle given the radius 
function areaOfcircle(radius){
    let pi = 3.142
    return pi * radius * radius
}

console.log( areaOfcircle(7));


// let fruits = ['orange', 'banana', 'mango', 'watermelon']
// let juice = fruits.map(each => `${each} juice`)
// console.log(juice)

// let students = ['Ayo', 'Peter', 'James', 'Isaac', 'Jerry']

// let dev = students.map(student => `Dev ${students}`)
// console.log(dev)

// let names = student.filter(student => student.endsWith('y'))
// let length = students.filter(student => student.length  > 3)
// console.log(names)
// console.log(length)



let email = ['amaka@gmail.com', 'adeshina@yahoo.com', 'yenni@hotmail.com', 'peru@gmail.com']

//class work
// : usimg filter method , print the only email that end with @gmail.co, and change to upper case

let emails = email.filter(email => email.endsWith("@gmail.com")).map(email => email.toUpperCase());
console.log(emails)