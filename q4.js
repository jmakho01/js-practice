/* 4. Write a program that checks if a given string is a palindrome (using a loop).
A palindrome is a word, number, or other sequence of characters that reads the same forward and backward (assume there will be no spaces, tabs or punctuation).
*/

function checkPalindrome(textInput) {
    var textArray = textInput.split("");
    for(let i = 0; i < textArray.length; i++)
    {
        if(textArray[i] !== textArray[textArray.length - 1 - i])
        {
            return false;
        }
    }
    return true;
}

// Test for palindrome

let testString = "racecar"; // true
let testString2 = "hello"; // false

// TODO: display the result of the test strings in the console
const result1 = checkPalindrome(testString);
const result2 = checkPalindrome(testString2);
console.log("Result for testString:", result1);
console.log("Result for testString2:", result2);