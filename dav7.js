const student = {
    firstName: "Sofi",
    lastName: "Shalikashvili",
    age: 25,
    scores: [4,7,5,3,2],
    fullName: function() {
        return this.firstName + " " + this.lastName;
    }
}
function sumScores(scores) {
    let sum=0;
    for (let a=0; a<scores.length; a++){
        sum +=scores[a];
    }
    return sum;
}
console.log(sumScores(student.scores));