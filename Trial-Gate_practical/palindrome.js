// Practical: Palindrome Checker
// Write isPalindrome(text), which returns true if a string reads the same forwards and backwards, and false otherwise.

// Requirements:

// Upper and lower case are treated the same, so 'Level' is a palindrome.
// Spaces are ignored, so 'race car' is a palindrome.
// An empty string returns true.

// Example:

// console.log(isPalindrome('Level'));    // true
// console.log(isPalindrome('race car')); // true
// console.log(isPalindrome('hello'));    // false
// console.log(isPalindrome(''));         // true

function isPalindrome(text) {
    var cleanText = text.toLowerCase().replaceAll(" ", "");
    var reversedText = cleanText.split("").reverse().join("");

    if (cleanText === reversedText) {
        return true;
    } else {
        return false;
    }
}

console.log(isPalindrome("A man a plan a canal Panama"));
