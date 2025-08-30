import React, { useState } from "react";
import EmployeeCard from "./EmployeeCard";
import "./EmployeeCard.css";

const EmployeeList = () => {
  const [employees, setEmployees] = useState([
    { id: 1, name: "Alice Johnson", designation: "Software Engineer", department: "IT", isActive: true },
    { id: 2, name: "Bob Smith", designation: "HR Executive", department: "HR", isActive: false },
    { id: 3, name: "Charlie Brown", designation: "Marketing Manager", department: "Marketing", isActive: true },
  ]);

  // Promote handler
  const handlePromote = (id) => {
    setEmployees((prev) =>
      prev.map((emp) =>
        emp.id === id ? { ...emp, designation: "Senior " + emp.designation } : emp
      )
    );
  };

  return (
    <div className="employee-list">
      <h1>👨‍💼 Employee Directory</h1>
      <div className="employee-grid">
        {employees.map((emp) => (
          <EmployeeCard
            key={emp.id}
            name={emp.name}
            designation={emp.designation}
            department={emp.department}
            isActive={emp.isActive}
            onPromote={() => handlePromote(emp.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default EmployeeList;
