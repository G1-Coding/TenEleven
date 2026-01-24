let sc1 = 60
let sc2 = 70
let sc3 = 80
let sc4 = 90
let total = sc1 + sc2 + sc3 + sc4
let avg = total / 4;
// let grade = " ";
if(avg < 50) {
    var grade = "F"
} else if(avg < 60) {
    var grade = "E"
}else if(avg < 70) {
    var grade = "D"
}else if(avg < 80) {
    var grade = "c"
}else if(avg < 90) {
    var grade = "B"
}else if(avg < 100) {
    var grade = "A"
}



console.log("HTML score  : ",sc1)
console.log("CSS score   : ",sc2)
console.log("JVS score   : ",sc3)
console.log("PHP score   : ",sc4)
console.log("Total       : ",total)
console.log("Average     : ",avg)
console.log("Grade       : ",grade)

