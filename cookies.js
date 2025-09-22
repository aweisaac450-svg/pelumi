// creating a cookie 
// document.cookie = 'username = kevin'
// console .log(document.cookie)
// set expire date 
// document.cookie = 'username = kevin; max-age = 5000'


// let date = new Date()
// date.setDate(date.getDate() + 7)
// document.cookie = 'username=Kevin; expires=' + date.toUTCString;

// document.cookie - 'username=Kevin; 1 January 2026 00:00:00'

// //delete a cookie
// document.cookie = 'username=Kevin; max-age=0'
// console.log(document.cookie)

// Path attribute 
document.cookie = 'username=kevin; path/cookie.html; 1 January 2026 00:00:00'