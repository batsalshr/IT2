//High Order function 

const employees = [
    {id:1, name: 'Ram', salary: 10000, skills: ['JAVA', 'ANGULAR']},
    {id:2, name: 'Shyam', salary: 9000, skills: ['Oracle', 'LINUX']}
];
//print all the names of employee
employees.forEach((n)=>console.log(n.name))

//join all names with comma
console.log(employees.map((k)=>k.name).join(', '))

//get total salary of all employees
console.log(employees.map((s)=> s.salary).reduce((p,c)=>p+c,0))

//get employees with salary > 5000
console.log(employees.filter((x)=> x.salary > 5000))

//return true if there is an employee whose salary < 11000
console.log(employees.some((e, i) => {
    console.log(`Index at: ${i}`);
    return e.salary < 11000;
}));