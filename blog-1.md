1.Why any is called a "type safety hole" and why unknown is safer?

In typeScript any means a variable can store any kind of data. When we use any TypeScript stops cheacking the type of the value. Because of this many mistakes can happen in the program. That is why any is called a type safety hole.

code Example:
let data: any = 'Rabbi';
data = 10;
console.log(data.toUpperCase());

Here data becomes a number, but we are using a string method. TypeScript will not show an error before running the program.

unknown is safer than any. We must check the type before using the value.

code Example:
let data: unknown = 'Rabbi';
if (typeof data == "string"){
  console.log(data.toUpperCase());  
}
This checking process is called type narrowing.
Type narrowing means checking a variable type and making it more specific. It helps TypeScript understand the real type of the value.