function checkPalindrome() {

    // Get the word entered by the user
    var myString = document.getElementById("word").value;

    // Remove special characters and convert to lowercase
    var input = myString.replace(/[^A-Z0-9]/ig, "").toLowerCase();

    // Reverse the string
    var reversedInput = input.split('').reverse().join('');

    // Check whether the word is a palindrome
    if (input === reversedInput && input !== "") {

        document.getElementById("result").innerHTML =
            myString + " is a palindrome!";

    } else {

        document.getElementById("result").innerHTML =
            myString + " is not a palindrome!";

    }
}
