

1
let student1 = { name: "Ali", age: 20, major: "Computer Science", grade: "A" };
console.log("1.", student1);

let car2 = { brand: "Toyota", model: "Corolla", color: "Blue", year: 2023 };
console.log("2.", car2.brand, car2.model);

2
let book3 = { title: "The Great Gatsby", author: "F. Scott Fitzgerald", pages: 180, genre: "Fiction" };
console.log("3.", book3["title"], book3["author"]);

3
let student4 = { name: "Ali", age: 20, major: "Computer Science", grade: "B" };
student4.age = 21;
student4.grade = "A";
console.log("4.", student4);

4
let customer5 = { name: "Hodan", phone: "0612345678", city: "Mogadishu" };
customer5["city"] = "Hargeisa";
console.log("5.", customer5);

5
let student6 = { name: "Amina", major: "Data Science" };
student6.nationality = "Somali";
student6["phoneNumber"] = "0615555555";
console.log("6.", student6)
6
let student7 = {
  name: "Ahmed", age: 22, major: "Information Technology",
  greet() { console.log("Hello, my name is " + this.name); }
};
student7.greet();

// 8.
let bankAccount8 = {
  holderName: "Mohamed", balance: 2500,
  showBalance() { console.log(this.holderName + " has " + this.balance); }
};
bankAccount8.showBalance();

9
let product9 = {
  name: "Laptop", price: 750, quantity: 10,
  calculateTotal() { return this.price * this.quantity; }
};
console.log("9.", product9.calculateTotal()); // 7500

10
let employee10 = { name: "Fatima", position: "Developer", department: "IT", salary: 900 };
for (let key in employee10) {
  console.log("10.", key + ": " + employee10[key]);
}
11
let student11 = { name: "Hassan", age: 21, major: "Computer Science", grade: "A" };
console.log("11.", Object.keys(student11));

12
let student12 = { name: "Maryan", age: 20, major: "Data Science", grade: "B" };
console.log("12.", Object.values(student12));

13
let product13 = { name: "Phone", price: 350, category: "Electronics", stock: 20 };
for (let [key, value] of Object.entries(product13)) {
  console.log("13.", key + ": " + value);
}

14
let student14 = { name: "Ahmed", age: 21, major: "Computer Science",
  courses: ["JavaScript", "Python", "SQL"] };
console.log("14.", student14.name, student14.courses);

15
let employee15 = { name: "Hodan", position: "Data Analyst",
  skills: ["Python", "SQL", "Excel", "Power BI"] };
console.log("15.", employee15.name, employee15.skills);

18
let restaurant16 = { name: "Hodan Restaurant", location: "Mogadishu",
  menu: ["Rice", "Pasta", "Chicken", "Fish"] };
console.log("16.", restaurant16.name, restaurant16.menu[0], restaurant16.menu[restaurant16.menu.length - 1]);

// 17. Add & change courses
let student17 = { name: "Amina",
  courses: ["Statistics", "Python", "Machine Learning", "Database"] };
student17.courses.push("NLP");
student17.courses[3] = "SQL";
console.log("17.", student17);

// 18. Nested address
let student18 = { name: "Abdullahi",
  address: { city: "Mogadishu", district: "Hodan", street: "Makaar" } };
console.log("18.", student18.name, student18.address.city);

// 19. Nested account
let customer19 = { name: "Khadra",
  account: { accountNumber: "ACC5001", accountType: "Savings", balance: 3200 } };
console.log("19.", customer19.name, customer19.account.balance);

// 20. Change nested phone
let employee20 = { name: "Hassan", position: "IT Manager",
  contact: { phone: "0611122334", email: "hassan@company.com" } };
employee20.contact.phone = "0699999999";
console.log("20.", employee20.contact);

// 21. Mixed nested access
let student21 = { name: "Mohamed", studentId: "S001",
  courses: ["JavaScript", "Database", "Networking"],
  address: { city: "Mogadishu", district: "Wadajir" } };
console.log("21.", student21.name, student21.courses[1], student21.address.city);

// 22. Product features & supplier
let product22 = { name: "Laptop", price: 900,
  features: ["8GB RAM", "256GB SSD", "Core i5"],
  supplier: { name: "SomTech", country: "Somalia" } };
console.log("22.", product22.name, product22.features, product22.supplier.name);

// 23. Constructor function
function Student(name, age, major) {
  this.name = name;
  this.age = age;
  this.major = major;
}
let s1 = new Student("Ali", 20, "Computer Science");
let s2 = new Student("Amina", 22, "Data Science");
console.log("23.", s1, s2);

// 24. Car class
class Car {
  constructor(brand, year) {
    this.brand = brand;
    this.year = year;
  }
  showInfo() {
    console.log("24.", this.brand + " - " + this.year);
  }
}
let c1 = new Car("Toyota", 2022);
let c2 = new Car("BMW", 2024);
c1.showInfo();
c2.showInfo();

// 25. JSON parse & stringify
let jsonString = '{"name":"Ahmed","age":21,"major":"Computer Science","courses":["JavaScript","Python","SQL"]}';
let student25 = JSON.parse(jsonString);
console.log("25.", student25.name, student25.courses);

student25.university = "Jamhuriya University";
let updatedJson = JSON.stringify(student25);
console.log("25.", updatedJson);
