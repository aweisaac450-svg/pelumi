function greeting(){
    alert('Hello World')
}
let users = [
    {name : 'John Doe', email: 'j@gmail.com', password: '12345'},
    {name : 'Jane Doe', email: 'j@gmail.com', password: 'yyyyy'},
    {name : 'Jennifer waltson', email: 'j@gmail.com', password: 'abcde'},
]

users.find(each) => console.log(`${each.name} - ${each.email}`);