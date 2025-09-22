let check = confirm('Are you sure')

if(check === true){
    alert('thanks for banking with us')
    
}
else{
        alert('Welcome back')
    }

    setTimeout(() => {
        document.querySelector('h1').style.color = 'green;'
    }, 5000);

    let count = 60

    setInterval(()=> {
        if(count === 0){
            count = 0
        }
        else{
            count--;
        }

        document.querySelector('h3').innerText = count;
        if (count >=30 && count < 46){
            document.querySelector('h3').style.backgroundColor = 'yellow'
        }
        else if(count < 30 && count > 0){
            document.querySelector('h3').style.backgroundColor = 'red';

        }
        else if ( count === 0){
            document.querySelector('h3').innerText = 'over'
        }
    }, 1000);



    alert(window.screen.availWidth);
    alert(window.screen.availHeight);
    alert(window.screen.colorDepth);

    alert(location.href);
    alert(location.pathname)
    window.location.reload;


// local storage

// localStorage.setItem('key', 'value');
// localStorage.setItem('key');
// localStorage.removeItem('key');
// localStorage.clear();

// const user = [
//   {id: 1, email: "a@b.com", name: "Amanda"}
// ];

// localStorage.setItem("user", JSON.stringify(user));

// let result = JSON.parse(localStorage.getItem("user") || "[]")

let input = document.getElementById("name");
let greet = document.getElementById("greet");
let btn = document.getElementById("save");

let name = localStorage.getItem("name");
if (saved_name) {
  greet.textContent = `Welcome Back ${name}`;
  input.value = name;
}

btn.addEventListener(('click', function(){
    let value = input.value.trim();
    if(!value) return 'Guest';
    localStorage.setItem('name', value);
    greet.textContent = `Nice to meet you ${value}`;
}))

let saved_name = localStorage.getItem('name');
if(saved_name){
    greet.textContent = `Welcome Back ${saved_name}`;
    input.value = saved_name;
}