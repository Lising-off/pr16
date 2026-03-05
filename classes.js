class Figure {
    constructor(name = 'Shape') {
        this.name = name;
    }
    getArea() {
        return 0;
    }
    getInfo() {
        return `${this.name} area: ${this.getArea()}`;
    }
}
class Circle extends Figure {
    constructor(radius) {
        super('Circle');
        this.radius = radius;
    }
    getArea() {
        return Math.PI * this.radius * this.radius;
    }
}
const circle = new Circle(5);
console.log(circle.getInfo());
console.log(`Circle radius 5: ${circle.getArea().toFixed(2)}`);

class Transport {
    constructor(brand, year) {
        this.brand = brand;
        this.year = year;
    }
    start() {
        console.log(`${this.brand} started`);
    }
}
class Car extends Transport {
    constructor(brand, year, doors) {
        super(brand, year);
        this.doors = doors;
    }
    signal() {
        console.log(`${this.brand} beep beep`);
    }
}
class Bike extends Transport {
    constructor(brand, year, type) {
        super(brand, year);
        this.type = type;
    }
    ring() {
        console.log(`${this.brand} ding ding`);
    }
}
const car1 = new Car('Honda', 2021, 4);
const bike1 = new Bike('Trek', 2022, 'mountain');
car1.start();
car1.signal();
console.log(`Car ${car1.brand} ${car1.year} ${car1.doors} doors`);
bike1.start();
bike1.ring();
console.log(`Bike ${bike1.brand} ${bike1.year} type ${bike1.type}`);

class Worker {
    constructor(name, salary) {
        this.name = name;
        this.salary = salary;
    }
    getSalary() {
        return this.salary;
    }
}
class Boss extends Worker {
    constructor(name, salary, bonus) {
        super(name, salary);
        this.bonus = bonus;
    }
    getSalary() {
        return this.salary + this.bonus;
    }
}
class Coder extends Worker {
    constructor(name, salary, hours, rate) {
        super(name, salary);
        this.hours = hours;
        this.rate = rate;
    }
    getSalary() {
        return this.salary + (this.hours * this.rate);
    }
}
const worker1 = new Worker('Alex', 40000);
const boss1 = new Boss('Elena', 60000, 20000);
const coder1 = new Coder('Mike', 50000, 15, 800);
console.log(`${worker1.name}: ${worker1.getSalary()} rub`);
console.log(`${boss1.name}: ${boss1.getSalary()} rub`);
console.log(`${coder1.name}: ${coder1.getSalary()} rub`);

class Creature {
    constructor(name) {
        this.name = name;
    }
    voice() {
        console.log(`${this.name} voice`);
    }
}
class Kitty extends Creature {
    constructor(name) {
        super(name);
    }
    voice() {
        console.log(`${this.name} meow meow`);
    }
    scratch() {
        console.log(`${this.name} scratch`);
    }
}
class Puppy extends Creature {
    constructor(name) {
        super(name);
    }
    voice() {
        console.log(`${this.name} woof woof`);
    }
    run() {
        console.log(`${this.name} run`);
    }
}
class Bull extends Creature {
    constructor(name) {
        super(name);
    }
    voice() {
        console.log(`${this.name} mooo mooo`);
    }
    milk() {
        console.log(`${this.name} milk`);
    }
}
const kitty = new Kitty('Snow');
const puppy = new Puppy('Rocky');
const bull = new Bull('Star');
kitty.voice();
puppy.voice();
bull.voice();
kitty.scratch();

class Box {
    constructor(w, h) {
        this.w = w;
        this.h = h;
    }
    area() {
        return this.w * this.h;
    }
    perimeter() {
        return 2 * (this.w + this.h);
    }
    info() {
        return `Box ${this.w}x${this.h} area ${this.area()} perim ${this.perimeter()}`;
    }
}
class Cube extends Box {
    constructor(side) {
        super(side, side);
        this.side = side;
    }
    info() {
        return `Cube side ${this.side} area ${this.area()} perim ${this.perimeter()}`;
    }
}
const box = new Box(4, 7);
const cube = new Cube(5);
console.log(box.info());
console.log(cube.info());

class Item {
    constructor(title, writer, year) {
        this.title = title;
        this.writer = writer;
        this.year = year;
    }
    info() {
        return `"${this.title}" ${this.writer} ${this.year}`;
    }
}
class Story extends Item {
    constructor(title, writer, year, type) {
        super(title, writer, year);
        this.type = type;
    }
    info() {
        return `${super.info()} story type ${this.type}`;
    }
}
class Science extends Item {
    constructor(title, writer, year, field) {
        super(title, writer, year);
        this.field = field;
    }
    info() {
        return `${super.info()} science field ${this.field}`;
    }
}
const story = new Story('The Hobbit', 'Tolkien', 1937, 'fantasy');
const science = new Science('Cosmos', 'Sagan', 1980, 'astronomy');
console.log(story.info());
console.log(science.info());

class ItemShop {
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }
    getPrice() {
        return this.price;
    }
    info() {
        return `${this.name}: ${this.getPrice()} usd`;
    }
}
class SaleItem extends ItemShop {
    constructor(name, price, sale) {
        super(name, price);
        this.sale = sale;
    }
    getPrice() {
        const saleAmount = (this.price * this.sale) / 100;
        return this.price - saleAmount;
    }
}
class VipItem extends ItemShop {
    constructor(name, price, extra) {
        super(name, price);
        this.extra = extra;
    }
    getPrice() {
        return this.price + this.extra;
    }
}
const simple = new ItemShop('Hat', 500);
const sale = new SaleItem('Hat sale', 500, 15);
const vip = new VipItem('Hat vip', 500, 300);
console.log(simple.info());
console.log(sale.info());
console.log(vip.info());

class Human {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    hello() {
        console.log(`I am ${this.name} ${this.age} y.o.`);
    }
}
class Pupil extends Human {
    constructor(name, age, id, field) {
        super(name, age);
        this.id = id;
        this.field = field;
    }
    hello() {
        super.hello();
        console.log(`Pupil id ${this.id} field ${this.field}`);
    }
    learn() {
        console.log(`${this.name} learning`);
    }
}
class Mentor extends Human {
    constructor(name, age, empId, lesson) {
        super(name, age);
        this.empId = empId;
        this.lesson = lesson;
    }
    hello() {
        super.hello();
        console.log(`Mentor id ${this.empId} lesson ${this.lesson}`);
    }
    explain() {
        console.log(`${this.name} explaining`);
    }
}
const pupil = new Pupil('Kate', 19, 'P001', 'Math');
const mentor = new Mentor('Paul', 42, 'M001', 'Physics');
pupil.hello();
pupil.learn();
console.log('---');
mentor.hello();
mentor.explain();

class Life {
    constructor(name) {
        this.name = name;
    }
    air() {
        console.log(`${this.name} breath`);
    }
}
class Fur extends Life {
    constructor(name, fur) {
        super(name);
        this.fur = fur;
    }
    feed() {
        console.log(`${this.name} feed kids`);
    }
}
class Puppy2 extends Fur {
    constructor(name, type) {
        super(name, true);
        this.type = type;
    }
    bark() {
        console.log(`${this.name} woof woof`);
    }
    air() {
        console.log(`${this.name} (${this.type}) breath air`);
    }
}
const puppy2 = new Puppy2('Max', 'Husky');
puppy2.air();
puppy2.feed();
puppy2.bark();
console.log(`Fur: ${puppy2.fur ? 'yes' : 'no'}`);

class Form {
    constructor(name = 'Form') {
        if (this.constructor === Form) {
            throw new Error('Form abstract class');
        }
        this.name = name;
    }
    area() {
        throw new Error('need area method');
    }
    info() {
        return `${this.name} area ${this.area()}`;
    }
}
class Tri extends Form {
    constructor(base, height) {
        super('Triangle');
        this.base = base;
        this.height = height;
    }
    area() {
        return (this.base * this.height) / 2;
    }
}
class Rect extends Form {
    constructor(w, h) {
        super('Rectangle');
        this.w = w;
        this.h = h;
    }
    area() {
        return this.w * this.h;
    }
}
try {
} catch (e) {
    console.log('Error:', e.message);
}
const tri = new Tri(8, 4);
const rect = new Rect(5, 6);
console.log(tri.info());
console.log(rect.info());