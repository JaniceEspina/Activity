const sectionA = ["Anna", "Brain", "Chalrie"];
const sectionB = ["Diana", "Ethan"];

const combined = [...sectionA, ...sectionB];
console.log(combined);

const car = {
 brand: "Toyota",
 model: "Corola",
 year: 2020,
 owner: {
    name :"Alex",
    age : 30,
 },
};

const { brand, model, owne: { name, age } } = car

console.log("Brand:", brand);
console.log("Model:", model);
console.log("Owner Name:", name);
console.log("Ower Age:", age);

const grades =  [75, 80, 90];
const updateGrades = grades. map(grade => grade + 5);

console.log("Updated Grade:", updateGrades);