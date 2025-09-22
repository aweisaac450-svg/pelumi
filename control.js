// types of control statement 
// for loop
// for (let i = 0; i <= 100; i++) {
//     console.log(i)
// }

// let boutique = [
//     {name: 'Jeans', price: 30000, color:'black'},
//     {name: 'Jacket', price: 40000, color:'brown'},
//     {name: 'Chelsea boot', price: 35000, color:'brown'},
// ]

// for( let i = 0; i < boutique.length; i++) {
//     console.log(boutique[i])
// }

//while loop
// let line = 1
// while (line <= 10) {
//     console.log('I will be a great developer')
//     line++;
// }

// // do while loop
// do{
//     console.log('i will be a great developer');
//     line++
// } while(line<=10)

// for of loop (loop through an array)
// for (let each of boutique){
    //     console.log(each);
    // }


// for in loop (loop through an object)
// let movie = {
//     title: 'F1',
//     year: '2025',
//     genre: 'Sport, Action, Thriller',
//     rating: 9
// }

// for(let each in movie) {
//     // console.log(each + " - " + movie[each]);
//     console.log(`${each} - ${movie[each]}`);
// }

// for(let i =2; i<= 20; i+=2){
//     console.log(i)

// }
// for(i = 1; i<= 20; i++){
//     if(i % 2 === 0 ) {
//         console.log(i)
//     }
// }

// let guessednumber = Math.floor(Math.random() * 20) + 1;
// let guess;
// let attempt = 0;
// let maxAttempts = 5;

// while(guess != guessednumber){
//     guess = Number(prompt('Guess number from to 1 to 20'))
//     attempt++;

//     if(guess === guessednumber){
//         alert('Congratulations, the number is corect')
//         break;
//     }
//     else {
//         alert('Incorrect, Try again!, you have' + (maxAttempts - attempt) + 'attempts left')
//     }
//     if(guess!== guessednumber && attempt === maxAttempts){
//         alert('Sorry, you have used all your attempts. The correct number is' + guessednumber)
//     }
// }

//ATM SIMULATION
let pin = 1234
let enterPin = prompt('Enter your pin');

if (Number(enterPin) === pin) {
    alert('Welcome to your account');

    let balance = 5000000000;
    let option = prompt('Choose an option: \n1. Check Balance \n2. Deposit cash \n3. Withdraw cash');

    if(option === '1'){
        alert(`Your balance is $${balance}`);
    }
    else if (option === '2'){
        let deposit = Number(prompt('Enter amount to deposit'));
        balance += deposit;
        alert(`You have successfully deposited$${deposit}. Your new balance is $${balance}`);
    }
    else if (option === '3'){
        let withdraw = Number(prompt('Enter amount to Withdraw'))
        if (withdraw <= balance) {
            balance -= withdraw;
            alert(`You have successfully withdrawn $${withdraw}. Your new balance is $${balance}`);
        }
        else {
            alert('Insufficient Funds');
        }
    }
    else{
        alert('Invalid Option');
    }
    
}
else{
    alert('Incorrect Pin')
}