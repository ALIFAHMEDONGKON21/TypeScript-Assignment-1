
#What are some differences between interfaces and types in TypeScript?
TypeScript-এ interface এবং type — দুটোই object-এর structure define করতে ব্যবহৃত হয়, কিন্তু কিছু গুরুত্বপূর্ণ পার্থক্য আছে।

১. Interface extend করা সহজ (Inheritance)

Interface অন্য interface-কে খুব সহজে extend করতে পারে।
interface Person {
  name: string;
}

interface Student extends Person {
  roll: number;
}
২. Type দিয়ে শুধু object নয়, আরও অনেক ধরনের type define করা যায়

Type alias primitive, union, intersection সবকিছু define করতে পারে।

type ID = string | number;
type Status = "active" | "inactive";
৩. Interface-এ declaration merging হয়

একই নামের দুইবার interface দিলে TypeScript নিজে নিজে merge করে।

interface User {
  name: string;
}

interface User {
  age: number;
}


#Provide an example of using union and intersection types in TypeScript

TypeScript-এ Union এবং Intersection types খুব শক্তিশালী। এগুলো দিয়ে আমরা বিভিন্ন type combine বা restrict করতে পারি।
1 Union Type (|)

Union type ব্যবহার করা হয় যখন একটি variable একাধিক type হতে পারে।

একটি ভেরিয়েবল number বা string হতে পারে
let value: number | string;

value = 10;      
value = "Hello";

function printId(id: number | string) {
  console.log("ID:", id);
}

printId(123);      
printId("ABC123"); 

Union type মানে variable number অথবা string হবে, কিন্তু অন্য কিছু হলে error হবে।


2 Intersection Type (&)

Intersection type ব্যবহার করা হয় যখন একটি variable বা object একাধিক type-এর combination হতে হবে।

interface Person {
  name: string;
  age: number;
}

interface Employee {
  employeeId: number;
}

Person এবং Employee দুইটাই মিলে এমন object
type Staff = Person & Employee;

const staff1: Staff = {
  name: "Alice",
  age: 25,
  employeeId: 101
};

Intersection type মানে object দুইটা type-এর property সবগুলো থাকতে হবে।
