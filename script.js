// Task1
const car = {
    brand: "Toyota",
    model: "Corolla",
    year:   2020,
    color: ["red", "blue", "green"],
    //Task2
    getCarInfo: function() {
        return `Brand: ${this.brand}, Model: ${this.model}, Year: ${this.year}`;
    }
}

console.log(car['brand'], car['model'], car['year'], car['color'][0]);
console.log(car.getCarInfo());

// Task3
const student = {
    name: "Alice",
    age: 21,
    grade: "A",
}
let propertyName = 'grade';
console.log(student[propertyName]);

// Task4
const product = {
    name: "Ноутбук",
    price: 1200,
    category: "Electronics",
    stock: 30
};

const getProprties = (obj) => {
    return Object.keys(obj);
}
console.log(getProprties(product));
