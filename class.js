// class Cake{
//     constructor(name, recipe){
//         this.name = name;
//         this.recipe = recipe;

//     }
//     bake(){
//         console.log(`This is a ${this.name}and the recipe for it is ${this.recipe}`)
//     }
// }

// let chocolate = new Cake('Chocolate cake', '(Butter, chocolate, eggs, flour, sugar, baking powder, preservation)')
// chocolate.bake();

// encapsulation

// class BankAccount {
//     #balance = 0;

//     deposit(amount) {
//         this.#balance+= amount
//     }

//     withdraw(amount) {
//         if(amount < this.#balance){
//             this.#balance -= amount;
//             return amount + "withdraw successful"
//         }
//         else{
//             console.log("insufficient balance, your balance is" + this.#balance)
//         }
//     }

//     getBalance() {
//         return this.#balance;
//     }
// }

// let myAccount = new BankAccount();
// myAccount.deposit(1000);
// myAccount.withdraw(500);
// console.log(myAccount.getBalance());


// class Car {
//     #speed = 0
//     constructor(brand){
//         this.brand = brand;
//     }
//     accelerate(amount) {
//         if (amount > 0){
//             this.#speed += amount;
//             return `The ${this.brand} is now going at ${this.#speed} mph`;
//         }
//         brake(amount){
//             if(amount > 0){
//                 this.#speed -= amount;

//                 if(this.#speed < 0){
//                     this.#speed = 0;
//                 }
//             }
//         }
        
        
//     }
//     getSpeed(){
//         return this.#speed + 'mph';
//     };
// }

// inheritance
// class Pet {
//     constructor(name){
//         this.name = name;
//     }
//     speak(){
//         console.log(`${this.name} makes a sound`)
//     }
// }

// class Dog extends Pet {
//     speak(){
//         console.log(`${this.name} barks`)
//     }
// }

// let dog = new Dog('Buddy');
// console.log(dog.name);
// dog.speak();


// class CompanyAttendance {
//     constructor(name, email, phoneNo){
//         this.name = name
//         this.email = email
//         this.phoneNo = phoneNo
//     }

//     login(){
//         console.log(`${this.name} has logged in`)
//     }
// }

// class Worker extends CompanyAttendance {
//     constructor(name, email, phoneNo, clocked_in){
//         super(name, email, phoneNo)
//         this.clocked_in = clocked_in
//     }
//     thumbPrint(){
//         console.log(`${this.name}has arrived`)
//     }
// }

// class Manager extends CompanyAttendance {
//     constructor(name, email, phoneNo, remarks){
//         super(name, email, phoneNo)
//         this.remarks = remarks
//     }
//     sendEmail(){
//         console.log(`${this.name} has sent an email`)
//     }
// }

// let worker1 = new Worker('John Doe', 'john@example.com', '123-456-7890', true);
// worker1.thumbPrint();
// worker1.login();

// let manager1 = new Manager('Jane Smith', 'jane@example.com', '098-765-4321', true);
// manager1.sendEmail();

// class Jiji {
//     constructor(name, price){
//         this.name = name;
//         this.price = price;
//     }
//     getDetails(){
//         return(`${this.name} costs $${this.price}`);
//     }
// }

// class Vehicle extends Jiji {
//     constructor(name, price, brand){
//         super(name, price)
//         this.brand = brand;
//     }
//     getDetails(){
//        return(`${super.getDetails()} and the brand is ${this.brand}`);
//     }
// }
// let car2 = new Vehicle('Toyota Camry', 24000, 'Toyota');
// console.log(car2.getDetails());


// class Payment{}

// Parent class
class Notification {
  send() {
    throw new Error("Subclasses must implement this method");
  }
}
class Email extends Notification {
  send() {
    return "Sending Email notification: You’ve got mail!";
  }
}

class SMS extends Notification {
  send() {
    return "Sending SMS notification: New message on your phone.";
  }
}
class ChatApp extends Notification {
  send() {
    return "Sending ChatApp notification: You have a new chat message.";
  }
}

function notifyUser(notification) {
  console.log(notification.send());
}
notifyUser(new Email());
notifyUser(new SMS());
notifyUser(new ChatApp());

//ABSTRACTION
class Employee {
  constructor(name) {
    if (new.target === Employee) {
      throw new Error("Cannot instantiate or access Employee directly");
    }
    this.name = name;
  }
  calculateSalary() {
    throw new Error("Method 'calculateSalary()' must be implemented.");
  }
}
class FullTimeEmployee extends Employee {
  constructor(name, monthlySalary) {
    super(name);
    this.monthlySalary = monthlySalary;
  }
  calculateSalary() { dbdbddh
    return this.monthlySalary;
  }
}

class PartTimeEmployee extends Employee {
  constructor(name, hourlyRate, hoursWorked) {
    super(name);
    this.hourlyRate = hourlyRate
    this.hoursWorked = hoursWorked
  }
  calculateSalary(){
    return this.hourlyRate * this.hoursWorked
  }
}

let fullTime = new FullTimeEmployee('Ken', 10000)
console.log(`${fullTimeullTime.name}'s salary: $${fullTime.calculateSalary()}`)

let partTime = new PartTimeEmployee('Thomas', 14, 20)
console.log(`${partTimeTime.name}'s salary: $${partTimeTime.calculateSalary()}`)

   