// 3. Remove duplicates from an array (using a loop). FYI: array.includes(element) checks if an element is in an array
function removeDuplicates(array) {
    var newArray = [];
    for(i = 0; i < array.length; i++)
    {
        if(!newArray.includes(array[i]))
        {
            newArray.push(array[i]);
        }
    }
    return newArray;
}

// Test for remove duplicates

let testArray3 = [1, 2, 3, 4, 5, 1, 2, 3, 4, 5]; // [1, 2, 3, 4, 5]

// TODO: display the array with duplicates removed in the console
const solution3 = removeDuplicates(testArray3);
console.log("The solution is:", solution3);