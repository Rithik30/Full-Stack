//install nodemon to allow for re-run the file and implement changes
// if any chances are being made just by saving the file
// nodemon allows for it


//import from readline
//const readline = required("readline") //old syntax

import readline from "readline"; //new syntax

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
const employees = [{ id: 1, name: "Rithik", age: 21 }];

//splice in js - removes the elements from an array, accepts(index, count)
//show menu function
function showMenu() {
    console.log("\n Employee Management");
    console.log("1. Add Employee"); //addEmp
    console.log("2. List Employees"); //listEmp
    console.log("3. Remove employee"); //delEmp
    console.log("4. Exit");
    rl.question("What is your choice ", handleInput);
}

function handleInput(choice) {
    switch (choice.trim()) {
        case '1':
            addEmp();
            break;
        case '2':
            listEmp();
            break;
        case '3':
            delEmp(); //use find index - delete using splice method
            break;
        case '4':
            rl.close();
            break;
        default:
            console.log("Invalid Input");
            showMenu();
            break;
    }
}

function addEmp() {
    rl.question("Enter employee name: ",
        (name) => {
            rl.question("Enter employee age:", (age) => {
                const newEmp = {
                    id: Date.now(),
                    name: name,
                    age: age,
                };
                employees.push(newEmp);
                console.log(`Employee ${name} added successfully!`);
                showMenu();
            });
        });
}

// List all employees
function listEmp() {
    if (employees.length === 0) {
        console.log("No employees found.");
    } else {
        console.log("\n--- Employee List ---");
        console.log("ID\t\t\tName\t\tAge");
        employees.forEach((emp) => {
            console.log(`${emp.id}\t${emp.name}\t\t${emp.age}`);
        });
    }
    showMenu();
}

// Delete employee by ID
function delEmp() {
    rl.question("Enter employee ID to remove: ", (id) => {
        const index = employees.findIndex((emp) => emp.id == id);

        if (index !== -1) {
            const removed = employees.splice(index, 1);
            console.log(`Employee ${removed[0].name} (ID: ${removed[0].id}) removed.`);
        } else {
            console.log("Employee not found!");
        }

        showMenu();
    });
}

showMenu();
