// Problem 1:
function filterEvenNumbers(array: number[]): number[] {
    return array.filter(number => number % 2 == 0)
}

//Problem 2:
function reverseString(input: string): string {
    return input.split("").reverse().join('')
}

//Problem 3:
type StringOrNumber = string | number;
function checkType(input: StringOrNumber): "String" | "Number" {
    if (typeof input === 'string') {
        return "String"
    } else return "Number"
}

//Problem 4:
function getProperty<T, K extends keyof T>(obj: T, key: K):T[K] {
    return obj[key]
}

//Problem 5:
interface Book {
    title: string,
    author: string,
    publishedYear: number,

}
function toggleReadStatus(obj: Book) {
    return { ...obj, isRead: true }
}

//Problem 6:
class Person {
    name: string;
    age: number
    constructor(name: string, age: number) {
        this.name = name;
        this.age = age
    }
}
class Student extends Person {
    grade: string
    constructor(name: string, age: number, grade: string) {
        super(name, age)
        this.grade = grade
    }
    getDetails(): string {
        return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`
    }
}

//Problem 7:
function getIntersection(arr1: number[], arr2: number[]): number[] {
    const common= arr1.filter(number => arr2.includes(number))
    return [...new Set(common)]
}
