// ==//equal to
// === strictly equal 
// != not equal
// > greater than
// < less than
// >= greater than or equals to
// <= less than or equals to 

// LOGICAL OPERATORS
//&& and - compare the two data and can only print if both informations are true
// || or - compare the both data and one of them has to be true for it to be printed

let age = 18

// console.log(age == 18)
// console.log(age === 18)
// console.log(age > 18)
// console.log(age >= 18)
// console.log(age < 20)
// console.log(age <= 20)
// console.log(age != 18)

// if( age  >= 21) {
//     console.log('You may enter')
// } else {
//     console.log('You are too young')
// }

let score = 85
if(score >=90) {
    console.log('A')
}
else if ( score < 90 && score >= 85) {
    console.log('B')
}
else if( score < 85 && score >= 65) {
    console.log('C')
}
else if( score < 65 && score>= 50){
    confirm.log('D')
}
else{
    console.log('F')
}

let number = 9

if(number % 2 === 0){
    console.log('This is an even number')
}
else {
    console.log('This is an odd number')
}
 
let year = 20
let ticket = true
if(year >= 18 && ticket){
    console.log('You can enter')
}
else{
    console.log('You cannot enter')
}
// switch statement

let menu = 2
switch(menu){
    case 1:
        console.log('Chickwizz');
        break;
    case 2:
        console.log('Burger')
        break;
    case 3: 
        console.log('Fried rice and asun');
}

let day = 1
switch(day){
    case 1:
        console.log('Monday');
        break;
        case 2:
        console.log('Tuesday');
        break;
        case 3:
        console.log('Wednesday');
        break;
        case 4:
        console.log('Thursday');
        break;
        case 5:
        console.log('Friday');
        break;
        case 6:
        console.log('Saturday');
        break;
        case 7:
        console.log('Sunday');
        
}