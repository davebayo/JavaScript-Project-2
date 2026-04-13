//string manipulation part

//Reversing a string
function reverseString(str) {
    return str.split("").reverse().join("");
}
//Count characters
function countCharacters(str) {
   return str.length; 
}

//capitalize 
function capitalizeWords(sentence) {
    return sentence
    .split(" ")
    .map (word => word.charAt(0).toUpperCase() + word.slice(1))
    .join (" ");
}



//find maximum
function findMax(arr) {
    return Math.max(...arr);
}

//find minimum
function findMin(arr) {
    return Math.min(...arr);
} 


//sum of array
function sumArray(arr) {
    return arr.reduce((sum, num) => sum + num, 0);
}

//filter array 
function filterArray(arr, conditionFn) {
    return arr.filter(condition.Fn);
}


filterArray([1,2,3,4,5,6], num => num % 2 === 0);



//factorial 
function factorial(n) {
    if (n === 0 || n === 1) return 1;
    return n * factorial(n - 1);
}

//prime  number checks
function isPrime(num) {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num %  i === 0) return false;
    }
    return true;
}

//fibonacci sequence 
function fibonachi(n) {
    let seq = [0, 1];
    for (let i = 2; i < n; i++) {
        seq.push(seq[i - 1] + seq[i - 2]);
    }
    return seq.slice(0 , n);
}


revrseString("hello");
countCharacters("hello");
capitalizeWords("hello world");

findMAax([1, 5, 3]);
findMin([1, 5, 3]);
sumArray([1, 2, 3]);
filterArray([1,2,3,4], n => n > 2);

factorial(5);
isPrime(7);
fibonachi(7);


