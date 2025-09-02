import React, {useState, useEffect} from "react";

function EmployeePagination(){

    const [employees, setEmployees] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);

    const rowsPerPage = 10;

    useEffect(() => {

        fetch("https://geektrust.s3-ap-southeast-1.amazonaws.com/adminui-problem/members.json")

        .then((res) => {

            if(!res.ok) throw Error("Network response was not ok");

            return res.json();
        })

        .then((data) => setEmployees(data))
        .catch(() => alert("Failed to fetch data"));
    }, []);
   

    const lastIndex = currentPage * rowsPerPage;

    const firstIndex = lastIndex - rowsPerPage;

    const currentEmployees = employees.slice(firstIndex, lastIndex);


    const totalPages = Math.ceil(employees.length / rowsPerPage);

    const handleNext = () => {

        if(currentPage < totalPages) setCurrentPage(currentPage + 1);

    };

    const handlePrevious = () => {
        if(currentPage > 1) setCurrentPage(currentPage - 1);


    };
return (

<div className="data">

    <h2>Employee Data Table</h2>

    <table className="table">

        <thead className="index">

            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
            </tr>
        </thead>

        <tbody>

            {currentEmployees.map((emp) => (

                <tr key = {emp.id}>
                    <td>{emp.id}</td>
                    <td>{emp.name}</td>
                    <td>{emp.email}</td>
                    <td>{emp.role}</td>
                    
                </tr>
            ))}
        </tbody>
    </table>

    <div className="button">
        <button className= "btn1" onClick = {handlePrevious}>Previous</button> 
        <span className="btn2">{currentPage}</span>
        <button className="btn3" onClick = {handleNext}>Next</button>

    </div>
</div>
)

};

export default EmployeePagination;