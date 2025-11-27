import { LinkedList } from "./app.js";

const animals = new LinkedList();

// animals.append("cat");
// animals.append("dog");
// animals.append("parrot");
// animals.prepend("snake");

animals.append("dog");
animals.append("cat");
animals.append("parrot");
animals.append("hamster");
animals.append("snake");
animals.append("turtle");

console.log(animals.toString());
const containStatus = animals.contains("dog");
console.log(containStatus)
// console.log(animals);
// console.log(animals.size());
// console.log(animals.at(3));
