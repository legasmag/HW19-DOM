const event1 = {
    name: "Oktoberfest",
    place: "Munich",
    seatsNumber: 120_000,
};

Object.defineProperty(event1, "internalCode", {
    value: 1,
    writable: false,
    enumerable: false,
    configurable: false,
});
console.log(event1);
console.log("List of keys:", Object.keys(event1));

for (const key in event1) {
    console.log(key);    
}
console.log("Changing key value:", Reflect.set(event1, "internalCode", 2));
console.log("Value of internalCode after change:", event1.internalCode);
console.log("Deleting internalCode:", Reflect.deleteProperty(event1, "internalCode"));

console.log("Properties of internalCode:", Object.getOwnPropertyDescriptor(event1, "internalCode"));


const participant1 = {
    name: "Jack Reed",
    age: 27,
};

Object.preventExtensions(participant1);
console.log("=======");
console.log("First participant before changes:", participant1);
participant1.hobbies = "shooting";
console.log("First participant after adding hobby:", participant1);
participant1.name = "John Doe";
console.log("Participant after changing name:", participant1);
Reflect.deleteProperty(participant1, "age");
console.log("Participant after deleting age:", participant1);
console.log("========");

const participant2 = {
    name: "John Dillinger",
    age: 30,
};

Object.seal(participant2);
console.log("Participant2 before changes:", participant2);
Reflect.set(participant2, "hobbies", "drinking");
console.log("Second participant after adding attempt:", participant2);
participant2.age = 80;
console.log("Participant after changing age:", participant2);
console.log("Deleting age of participant2:", Reflect.deleteProperty(participant2, "age"));
console.log("Participant after changes:", participant2);
console.log("========");

const participant3 = {
    name: "Noname",
    age: "Unknown",
}

Object.freeze(participant3);
console.log("Participant3 before changes:", participant3);
participant3.city = "Houston";
console.log("Third participant after adding attempt:", participant3);
console.log("Deleting name of participant3:", Reflect.deleteProperty(participant3, "name"));
console.log("Changing age of participant3:", Reflect.set(participant3, "age", 40));
console.log("Participant after changes:", participant3);