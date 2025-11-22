function myfunction(){
    for(i=0;i<10;i++)
    console.log(i);
}
myfunction();

function createFullName(firstName, lastName){
    console.log (firstName + ' ' + lastName)
}
createFullName('Rekha', 'Yellenki');

function printLowerCase(name) {
    console.log(name.toLowerCase());
}
printLowerCase('ShashiRekha');

function multiply(num1, num2) {
    return num1*num2;
    }

    console.log(multiply(3,5));


function checkCanDrive(age) {

    return (age >= 16);
    }
    var currentAge = 14;

    if (checkCanDrive(currentAge)){
        console.log('This person can drive');
    } 
    else {
        console.log('This person cannot legally drive');
    }

// find the lowest grade from an array of 5 grades.

let fullName = "rekha" + " " + "Y"; 
let gradesArray = [100, 79, 80, 90, 100];

function lowestGrade(gradeBook) {
    if (gradeBook.length > 0) {
        let lowGrade=gradeBook[0];
        for (let grade of gradeBook) {
            if (grade < lowGrade) {
            lowGrade = grade;
            }
        }
        return lowGrade;
    } 
    else {
    return 0;
    }
}

console.log("\n\nStudent: " + fullName);
console.log("Grades: ");
for (let i = 0; i < gradesArray.length; i++) { 
    console.log("\t" + (i+1) + ": " + gradesArray[i]);
}
console.log("Evaluation: ");
console.log("\tLowest Grade is: " + lowestGrade(gradesArray));


//Write a function that calculates and returns the square of a number,
// which is passed in as a parameter.  This function will take one parameter, and return that parameter multiplied by itself.  

function sqOfNumber(num){
    return num*num;
}
console.log(sqOfNumber(8));

// Write a function that raises a number x to the power y, and returns the result.  
// This function will take two parameters, x and y, and return the result.


function pow(num1, num2){
    let result = 1;
  for (let i = 0; i < num2; i++){
    result = result * num1;
    console.log(i)
  } 
  return result;
}
console.log(pow(8,3));