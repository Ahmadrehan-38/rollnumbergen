// Roll Number Generator & Student Verification

let students = ["Ali", "Ahmed", "Sara", "Ayesha", "Usman"];

function verifyStudent(name) {
    let found = false;

    for (let i = 0; i < students.length; i++) {
        if (students[i].toLowerCase() === name.toLowerCase()) {

            let rollNumber = 1001 + i;

            console.log("Student Name:", students[i]);
            console.log("Roll Number:", rollNumber);

            alert(
                "Student Found!\n\n" +
                "Name: " + students[i] +
                "\nRoll Number: " + rollNumber
            );

            found = true;
            break;
        }
    }

    if (!found) {
        console.log("Student Not Found");

        alert(
            "Student Not Found!\n" +
            "Please check the name and try again."
        );
    }
}

// User Input
let studentName = prompt("Enter Student Name:");
verifyStudent(studentName);