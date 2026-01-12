function Student(firstName, lastName, birthYear, grades) {
    this.firstName = firstName
    this.lastName = lastName
    this.birthYear = birthYear
    this.grades = grades
    this.attendance = new Array(25)
    this.attendanceIndex = 0;

    this.getAge = function () {
        return new Date().getFullYear() - this.birthYear
    }

    this.getAverageGrade = function () {
        const sum = this.grades.reduce((acc, grade) => acc + grade, 0)
        return sum / this.grades.length
    }

    this.present = function () {
        if (this.attendanceIndex < 25) {
            this.attendance[this.attendanceIndex++] = true
        }
    }

    this.absent = function () {
        if (this.attendanceIndex < 25) {
            this.attendance[this.attendanceIndex++] = false
        }
    }

    this.getAverageAttendance = function () {
        const filled = this.attendance.slice(0, this.attendanceIndex)
        const presentCount = filled.filter(f => f === true).length
        return presentCount / filled.length
    }




    this.summary = function () {
        const avgGrade = this.getAverageGrade()
        const avgAttendance = this.getAverageAttendance()

        if (avgGrade > 90 && avgAttendance > 0.9) {
            return "Молодець!"
        } else if (avgGrade > 90 || avgAttendance > 0.9) {
            return "Добре, але можна краще"
        } else {
            return "Редиска!"
        }
    };
}



const student1 = new Student("sfsf", "EFWF", 2006, [92, 99, 95, 82]);
const student2 = new Student("EFRGRG", "EFSFS", 2007, [60, 65, 70]);


for (let i = 0; i < 22; i++) student1.present();
for (let i = 0; i < 3; i++) student1.absent();

for (let i = 0; i < 10; i++) student2.present();
for (let i = 0; i < 15; i++) student2.absent();


console.log(student1.getAverageGrade());
console.log(student1.summary());

console.log(student2.getAverageGrade());
console.log(student2.summary());
