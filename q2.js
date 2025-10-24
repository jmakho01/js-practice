// 2. Find the largest number in an array (using a loop)
function findLargest(array) {
    var largestNum = -99;
    for(i = 0; i < array.length; i++)
    {
        if(array[i] > largestNum)
        {
            largestNum = array[i];
        }
    }
    return largestNum;
}

// Test for find largest
let testArray2 = [1, 4, 5, 4, 3]; // 5

// TODO: display the largest number in the array in the console
const solution2 = findLargest(testArray2);
console.log("The solution is:", solution2)