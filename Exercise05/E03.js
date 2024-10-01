var fs = require('fs');
fs.readFile('input.txt', (error, data) => {
    if (error) console.error(error)
    else {
        const numbers = data.toString().split(',').map(Number);
        const sum = numbers.reduce
        console.log("The sum of the numbers is:", sum);
    }
});
 console.log("Program ended")