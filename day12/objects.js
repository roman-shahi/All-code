
let student = {
    name: "roman",
    age: 20,
    isMarried: true,
    address: {
        country: "nepal",
        city:"kathmandu",
        ward: 10
    },
    explain: function(){
        //here,explain is a meathod,since it is performing something inside object
        console.log(this.name + "is" + this.age + "years old and he lives in" + this.address.city)
    }
}

//get student name,city
//using dot (.)notation
console.log(student.name)
console.log(student.address.city)
student.explain();

//using bracket notation
// console.log(student['name'])
// console.log(student['address']['city'])
// student['explain']();