import React, { Component } from "react";
import "./EmployeeCard.css";

class EmployeeCard extends Component {
  render() {
    const { name, designation, department, isActive, onPromote } = this.props;

    return (
      <div className="employee-card">
        <h2>{name}</h2>
        <p>
          <strong>Designation:</strong> {designation}
        </p>
        <p>
          <strong>Department:</strong> {department}
        </p>
        <p className={isActive ? "active" : "inactive"}>
          {isActive ? "Active ✅" : "Not Available ❌"}
        </p>
        <button onClick={onPromote} className="promote-btn">
          Promote 🚀
        </button>
      </div>
    );
  }
}

export default EmployeeCard;
