const n = 4;

function squarePattern(n) {
    let pattern = ""
    for (let i=0; i<n; i++) {
        for (let j=0; j<n; j++) {
            pattern += "* "
        }
        pattern += "\n"
    }
    return pattern
}
console.log(squarePattern(n))

/*
output -  
* * * * 
* * * * 
* * * * 
* * * * 
*/

function squarePattern(n) {
    let pattern = ""
    for (let i=0; i<n; i++) {
        for (let j=0; j<n; j++) {
            pattern += String.fromCharCode(65 + j) + " "
        }
        pattern += "\n"
    }
    return pattern
}
console.log(squarePattern(n))

/*
output - 
A B C D 
A B C D 
A B C D 
A B C D 

*/

function squarePattern(n) {
    let num = 0;
    let pattern = ""
    for (let i=0; i<n; i++) {
        for (let j=0; j<n; j++) {
            num++;
            pattern += num.toString() + " "
        }
        pattern += "\n"
    }
    return pattern
}
console.log(squarePattern(n))

/* 
1 2 3 4 
5 6 7 8 
9 10 11 12 
13 14 15 16 
*/



function squarePattern(n) {
    let pattern =""
    for (let i=0; i<n; i++) {
        for (let j=0; j<i+1; j++) {
            pattern += "*"
        }
        pattern += "\n"
    }
    return pattern
}
console.log(squarePattern(n))

/* 
// output - start pattern in triangle
*
**
***
****
*/