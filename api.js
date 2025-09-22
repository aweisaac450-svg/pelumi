// const chuckJokes = async ()=> {
//     try{
//         const response = await fetch('https://api.chucknorris.io/jokes/random')
//         const data = await response.json()
//         result = data.value;

//         let message = document.getElementById('message')
//         message.textContent = result;
//     }
//     catch(error){
//         console.error('Error fetching data:', error)
//     }
// }

// chuckJokes();

// let btn = document.getElementById('fetchDog')
// let img = document.getElementById('dog')

// btn.addEventListener('click', async() => {
//     try{ const response = await fetch ('https://dog.ceo/api/breeds/image/random')
//         const data = await response.json()
//         const result = data.message;

//         img.src = result;

//     }
//     catch(error){
//         console.error('Error fetching dog image', error)
//     }
// })

// async function fetchUsers() {
//     try {
//         const response = await fetch('https://randomuser.me/api/?results=10')
//         const data = await response.json()
//         console.log(data.results);

//         let h4 = document.createElement('h4')
//         let img = document.createElement('img')
//         let p = document.createElement('p')

//         data.results.forEach(user => {
//             img.src = user.picture.large
//             h4.innerText = `${user.name.first} ${user.name.last}`
//             p.innerText = user.email

//              document.getElementById('users').innerHTML += `
//                 <img src='${user.picture.large}' alt=''>
//                 <h4>${user.name.title} ${user.name.first} ${user.name.last}</h4>
//                 <p class="email">${user.email}</p>
//             `;
//         });

//     }
//     catch (error) {
//         console.error('Error fetching users:', error)
//     }
// }
// fetchUsers();

// let btn1 = document.getElementById('btn')
// let joke = document.getElementById('joke')

// btn1.addEventListener('click', async() => {
//     try {
//         const response = await fetch('https://dad-jokes-by-api-ninjas.p.rapidapi.com/v1/dadjokes', {
//             method: 'GET',
//             headers: {
//                 'x-Rapidapi-Key': 'eb5dd949d6msh004167c5f8563f6p162277jsnf8051a6eeb2a',
//                 'x-Rapidapi-Host': 'dad-jokes-by-api-ninjas.p.rapidapi.com'
//             }
//         })
//         const data = await response.json()
//         console.log(data);
//     } 
//     catch (error) {
//         console.error('Error fetching joke:', error)
//     }
// })

const API_KEY = 'aca525d7c568980af241b9288eb09c03'
const movies = document.getElementById('movies')
async function fetchMovie() {
    try{
        const response = await fetch(`https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}`)
        const data = await response.json()
        // console.log(data.results);
        const results = data.results;

        results.forEach(movie => {
            movies.innerHTML += `
                <div class="card">
                    <div class="card-img">
                        <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="${movie.title}">
                    </div>
                    <div class="card-content">
                        <h3>${movie.title}</h3>
                        <p>${movie.overview}</p>
                    </div>
                </div>`
        })
    }
    catch(error){
        console.error('Error fetching movie:', error)
    }
}
fetchMovie()
