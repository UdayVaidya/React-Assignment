/**
 * EmployeeCard Component
 * Displays details of a single employee and allows edit/delete actions.
 * @component
 * @param {Object} employee - Employee data (id, name, role, department)
 * @param {Function} onEdit - Callback for editing employee
 * @param {Function} onDelete - Callback for deleting employee
 */

import React from "react";
import '../assets/styles/EmployeeCard.css'

const EmployeeCard = ({ employee, onEdit, onDelete }) => {
  const { name, role, department } = employee;



  return (
    <div className="employee-card">
      <div>
        <h2>{employee.name}</h2>
        <p><span>Role:</span> {employee.role}</p>
        <p><span>Department:</span> {employee.department}</p>
      </div>

      <div className="card-actions">
        <button onClick={() => onEdit(employee)} className="card-btn edit">
          Edit
        </button>
        <button onClick={() => onDelete(employee.id)} className="card-btn delete">
          Delete
        </button>
      </div>
    </div>
  );
};

export default EmployeeCard;
