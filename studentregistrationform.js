let students = [];

const form = document.getElementById("form");
const message = document.getElementById("message");
const result = document.getElementById("result");
const searchBox = document.getElementById("searchBox");
const deleteBox = document.getElementById("deleteBox");
const formBox = document.getElementById("formBox");

form.addEventListener("submit", function(e){
    e.preventDefault();

    let student = {
        name: document.getElementById("name").value.trim(),
        father: document.getElementById("father").value,
        mother: document.getElementById("mother").value,
        mobile: document.getElementById("mobile").value,
        email: document.getElementById("email").value,
        dob: document.getElementById("dob").value,
        course: document.getElementById("course").value,
        branch: document.getElementById("branch").value,
        gender: document.getElementById("gender").value,
        address: document.getElementById("Address").value
    };

    students.push(student);
    message.innerHTML = "Student Added Successfully";
    form.reset();
});

function showForm(){
    formBox.style.display="block";
    searchBox.style.display="none";
    result.innerHTML="";
}

function showSearch(){
    searchBox.style.display="block";
    formBox.style.display="none";
    result.innerHTML="";
}

searchBox.addEventListener("keydown", function(e){
    if(e.key === "Enter"){
        let value = this.value.toLowerCase().trim();
        let found = students.filter(s => s.name.toLowerCase().includes(value));

        if(found.length > 0){
            showTable(found);
        }else{
            result.innerHTML = "Student Not Found";
        }
    }
});

function showAll(){
    searchBox.style.display="none";
    formBox.style.display="none";

    if(students.length === 0){
        result.innerHTML = "No Students Available";
        return;
    }
    showTable(students);
}

function showTable(data){
    let table = `<table border="1">
        <tr>
            <th>Name</th>
            <th>Father</th>
            <th>Mother</th>
            <th>Mobile</th>
            <th>Email</th>
            <th>DOB</th>
            <th>Course</th>
            <th>Branch</th>
            <th>Gender</th>
            <th>Address</th>
            <th>Action</th>
        </tr>`;

    data.forEach((s,index)=>{
        table+=`<tr>
            <td>${s.name}</td>
            <td>${s.father}</td>
            <td>${s.mother}</td>
            <td>${s.mobile}</td>
            <td>${s.email}</td>
            <td>${s.dob}</td>
            <td>${s.course}</td>
            <td>${s.branch}</td>
            <td>${s.gender}</td>
            <td>${s.address}</td>
            <td>
                <button onclick="deleteByIndex(${index})">Delete</button>
            </td>
        </tr>`;
    });

    table+=`</table>`;
    result.innerHTML=table;
}

function deleteByIndex(i){
    students.splice(i,1);
    showTable(students);
    message.innerHTML = "Student Deleted Successfully";
}

function clearForm(){
    form.reset();
    message.innerHTML = "";
}

/* message auto clear */
const inputs = document.querySelectorAll("input, textarea, select");

inputs.forEach(input => {
    input.addEventListener("focus", () => {
        message.innerHTML = "";
    });
});