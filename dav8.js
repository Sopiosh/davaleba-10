const student = {
    firstName: "Sofi",
    lastName: "Shalikashvili",
    age: 25,
    scores: [4,7,5,3,2],
    fullName: function() {
        return this.firstName + " " + this.lastName;
    }
}
console.log(student.firstName, student.age);
