// let document = document.getElementById('heading')
// heading.textContent = 'Hello World';
// heading.style.color = 'blue';

// document.getElementById('btn').onclick = function(){
//     document.getElementById('heading').textContent ='Hello World';
//     document.getElementById('heading').style.color = 'red';
// }

// let btn = document.getElementById('btn')

// btn.addEventListener('click', function(){
//     let heading = document.getElementById('heading')
//     heading.textContent = 'Hello World';
//     heading.style.color = 'red';
// })


// let menu = document.querySelector('.btn');

// menu.addEventListener('click', function(){
//     let navLinks = document.getElementById('nav-links');

//     if(navLinks.style.display === 'none'){
//         navLinks.style.display = 'block'
//     }
//     else{
//         navLinks.style.display = 'none'
//     }
// })

let form = document.getElementById('login')
let message = document.getElementById('message')

let view = document.querySelector('.view')
let close = document.querySelector('.close')

view.addEventListener('click', function(){
    document.getElementById('password').setAttribute('type','text');
    view.style.display = 'none'
    close.style.display = 'block'
})

close.addEventListener('click', function(){
    document.getElementById('password').setAttribute('type', 'password')
      view.style.display = 'block'
    close.style.display = 'none'
})

form.addEventListener('submit', function(e){
    e.preventDefault();

    let email = document.getElementById('email').value;

    if(email === '' && password === ''){
        message.textContent = 'Invalid Credentials, please fill all fields!';
        message.style.color = 'red'
    }
    else{
        message.textContent = 'Login successful'
        message.style.color = 'green'
    }
})