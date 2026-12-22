// THIS
// 1
const hero = {
  name: "Link",
};

function sayName() {
  console.log("Hero:", this.name);
}

sayName.call(hero);

// 2

const player = {
  nickname: "Shadow",
};

function introduce(level, rank) {
  console.log(`${this.nickname} — level ${level}, rank ${rank}`);
}

introduce.call(player, 27, "Gold");

// 3
const calc = {
  name: "calc1",
};

function sum(a, b, c) {
  console.log(`${this.name} result =`, a + b + c);
}

const nums = [4, 2, 10];

sum.apply(calc, nums);

// 4
const robot = {
  id: "RX-77",
  start() {
    console.log("Robot", this.id, "started");
  },
};

const startFn = robot.start;
const correctStart = startFn.bind(robot);
correctStart();

// 5
const shop = {
  title: "GigaShop",
  price: 100,
  showPrice() {
    console.log(this.title + " price:", this.price);
  },
};

function applyDiscount(percent) {
  this.price = this.price - this.price * (percent / 100);
}

const discountFn = applyDiscount;
discountFn.call(shop, 20);
shop.showPrice();

// CLASSES
// 1
class Vehicle {
  #maxSpeed;
  static vehicleTypes = {};
  constructor({ brand, model, year, speed = 0, maxSpeed = 200, type = "car" }) {
    this.brand = brand;
    this.model = model;
    this.year = year;
    this.speed = speed;
    this.#maxSpeed = maxSpeed;
    this.type = type;

    if (!Vehicle.vehicleTypes[type]) {
      Vehicle.vehicleTypes[type] = 0;
    }
    Vehicle.vehicleTypes[type]++;
  }

  accelerate(value) {
    const newSpeed = this.speed + value;
    if (newSpeed > this.#maxSpeed) {
      console.log("This speed is higher than max permissible speed");
    } else {
      this.speed = newSpeed;
    }
  }

  brake(value) {
    if (value <= this.speed && value > 0) {
      this.speed -= value;
    } else if (value < 0) {
      console.log("Value should be positive");
    } else {
      console.log("Speed can't be less than 0");
      this.speed = 0;
    }
  }

  showInfo() {
    return `Vehicle characteristics: model - ${this.model}, brand - ${this.brand}, year of production - ${this.year}, vehicle's speed - ${this.speed}, type - ${this.type}`;
  }

  static getVehicleCount(type) {
    const count = Vehicle.vehicleTypes[type];
    if (!count) {
      return 0;
    }
    return count;
  }

  get vehicleAge() {
    return new Date().getFullYear() - this.year;
  }

  set productionYear(value) {
    if (
      Number.isInteger(value) &&
      value <= new Date().getFullYear() &&
      value > 0
    ) {
      this.year = value;
    } else {
      console.warn("The production year is not correct!");
    }
  }
}

const mazda = new Vehicle({
  brand: "Mazda",
  model: "CX-5",
  year: 2020,
  speed: 120,
});

console.log(mazda.showInfo());
mazda.brake(25);
console.log(mazda.speed);
mazda.brake(-25);
console.log(mazda.speed);
mazda.accelerate(25);
console.log(mazda.speed);
mazda.brake(130);
console.log(mazda.speed);
mazda.accelerate(200);
console.log(mazda.speed);

const kia = new Vehicle({
  brand: "KIA",
  model: "Rio",
  year: 2010,
  speed: 100,
  maxSpeed: 180,
});

console.log(kia.showInfo());
kia.brake(90);
console.log(kia.speed);
kia.accelerate(20);
console.log(kia.speed);
console.log(kia.showInfo());

// 2
// console.log(kia.#maxSpeed);
kia.maxSpeed = 250;
kia.accelerate(200);
console.log(kia.speed);

// 3
const toyota = new Vehicle({
  type: "car",
  brand: "Toyota",
  model: "Corolla",
  year: 2018,
  speed: 60,
  maxSpeed: 190,
});

const bmw = new Vehicle({
  type: "car",
  brand: "BMW",
  model: "X5",
  year: 2022,
  maxSpeed: 250,
});
const volvo = new Vehicle({
  type: "truck",
  brand: "Volvo",
  model: "FH16",
  year: 2019,
  speed: 70,
  maxSpeed: 110,
});

const man = new Vehicle({
  type: "truck",
  brand: "MAN",
  model: "TGX",
  year: 2021,
  maxSpeed: 100,
});

const yamaha = new Vehicle({
  type: "motorcycle",
  brand: "Yamaha",
  model: "MT-07",
  year: 2020,
  speed: 50,
  maxSpeed: 210,
});

console.log(Vehicle.getVehicleCount("car"));
console.log(Vehicle.getVehicleCount("truck"));
console.log(Vehicle.getVehicleCount("motorcycle"));
console.log(Vehicle.getVehicleCount("cycle"));

// 4
console.log(yamaha.vehicleAge);
console.log(kia.vehicleAge);

kia.productionYear = 2012;
console.log(kia.year);

man.productionYear = 2027;
console.log(man.year);

man.productionYear = "2026";
console.log(man.year);

man.productionYear = 2026;
console.log(man.year);

man.productionYear = -100;
console.log(man.year);

// 5

class Car extends Vehicle {
  constructor({
    brand,
    model,
    year,
    speed = 0,
    maxSpeed = 200,
    type = "car",
    fuelType,
    numberOfDoors,
  }) {
    super({ brand, model, year, speed, maxSpeed, type });
    this.fuelType = fuelType;
    this.numberOfDoors = numberOfDoors;
  }
  showInfo() {
    return (
      super.showInfo() +
      `, fuel type - ${this.fuelType}, number of doors - ${this.numberOfDoors}`
    );
  }

  honk() {
    console.log(`${this.brand} ${this.model}: beep beep`);
  }
}

const audi = new Car({
  brand: "Audi",
  model: "A4",
  year: 2019,
  speed: 80,
  maxSpeed: 240,
  fuelType: "petrol",
  numberOfDoors: 4,
});

const ford = new Car({
  brand: "Ford",
  model: "Mustang",
  year: 2024,
  maxSpeed: 250,
  fuelType: "petrol",
  numberOfDoors: 2,
});

console.log(audi.showInfo());
console.log(ford.showInfo());
audi.honk();
ford.honk();

// 6

class ElectricCar extends Car {
  constructor({
    brand,
    model,
    year,
    speed = 0,
    maxSpeed = 200,
    type = "car",
    fuelType = "electricity",
    numberOfDoors,
    batteryCapacity,
    batteryLevel = 0,
  }) {
    super({
      brand,
      model,
      year,
      speed,
      maxSpeed,
      type,
      fuelType,
      numberOfDoors,
    });
    this.batteryCapacity = batteryCapacity;
    this.batteryLevel = batteryLevel;
  }

  chargeBattery(value) {
    if (value < 0 || !Number.isFinite(value)) {
      console.log("Value should be non-negative number!");
      return;
    }
    let charge = this.batteryLevel + value;
    if (charge > 100) {
      console.log("Charge can't be > 100");
      charge = 100;
    }
    this.batteryLevel = charge;
  }

  showInfo() {
    return (
      super.showInfo() +
      `, battery capacity - ${this.batteryCapacity}, battery level - ${this.batteryLevel}`
    );
  }
}

const ioniq = new ElectricCar({
  brand: "Hyundai",
  model: "Ioniq 5",
  year: 2022,
  maxSpeed: 185,
  numberOfDoors: 4,
  batteryCapacity: 77,
  batteryLevel: 15,
});

const tesla = new ElectricCar({
  brand: "Tesla",
  model: "Model 3",
  year: 2023,
  speed: 50,
  maxSpeed: 225,
  numberOfDoors: 4,
  batteryCapacity: 75,
  batteryLevel: 60,
});
console.log(tesla.showInfo());
console.log(ioniq.showInfo());

console.log(tesla.batteryLevel);
tesla.chargeBattery(20);
console.log(tesla.batteryLevel);
tesla.chargeBattery(-100);
console.log(tesla.batteryLevel);
tesla.chargeBattery("100");
console.log(tesla.batteryLevel);
tesla.honk();
console.log(tesla.vehicleAge);

console.log(ioniq.batteryLevel);
ioniq.chargeBattery(100);
console.log(ioniq.batteryLevel);
ioniq.chargeBattery(-20);
console.log(ioniq.batteryLevel);
ioniq.honk();
console.log(ioniq.year);
ioniq.productionYear = 2019;
console.log(ioniq.year);

// 7
class Motorcycle extends Vehicle {
  constructor({
    brand,
    model,
    year,
    speed = 0,
    maxSpeed = 200,
    type = "motorcycle",
    hasSidecar,
  }) {
    super({ brand, model, year, speed, maxSpeed, type });
    this.hasSidecar = hasSidecar;
  }

  accelerate(value) {
    console.log("Motorcycle is accelerating!");
    super.accelerate(value);
  }

  wheelie() {
    console.log(`The stunt was performed by a ${this.brand} ${this.model}!`);
  }

  showInfo() {
    return super.showInfo() + `, has a sidecar - ${this.hasSidecar}`;
  }
}

const kawasaki = new Motorcycle({
  brand: "Kawasaki",
  model: "Ninja 650",
  year: 2022,
  speed: 60,
  maxSpeed: 210,
  hasSidecar: false,
});

const harley = new Motorcycle({
  brand: "Harley-Davidson",
  model: "Street Bob",
  year: 2020,
  maxSpeed: 180,
  hasSidecar: true,
});

console.log(kawasaki.showInfo());
kawasaki.accelerate(30);
console.log(kawasaki.speed);
kawasaki.wheelie();
kawasaki.brake(100);
console.log(kawasaki.speed);

console.log(harley.showInfo());
harley.accelerate(100);
console.log(harley.speed);
harley.wheelie();
