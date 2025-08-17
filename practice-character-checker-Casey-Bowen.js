const readline = require('readline-sync'); //requiring readline
let favNovel = readline.question("What is the title of your favorite novel? "); //asking for favorite novel
console.log("Your favorite novel is: " + favNovel);
let num = readline.questionInt("What index of character would you like to find? "); //asking for index
console.log("You picked: " + num)
console.log("The character corresponding to that index is: " + favNovel[num]); //printing index of novel

