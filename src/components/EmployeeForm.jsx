
/**
 * EmployeeForm Component
 * Handles both Add and Edit employee logic
 * @param {Object} initialData - existing employee data for edit mode
 * @param {Function} onSave - callback to save employee data
 * @param {Function} onCancel - callback to close form without saving
 */

import React, { useEffect, useState } from 'react';
import '../assets/styles/EmployeeForm.css';

const EmployeeForm = ({ employeeData, onSave, onCancel }) => {
    const [employee, setEmployee] = useState({
        name: '',
        role: '',
        department: '',
        src: '',
    });

    useEffect(() => {
        if(employeeData) setEmployee(employeeData);
    },[employeeData]);

    const handleChange = (e) => {
        const { name, value} = e.target;
        setEmployee({ ...employee, [name]: value});
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if(!employee.name || !employee.role || !employee.department) {
            alert("Please fill all fields");
            return;
        }

        onSave(employee); // send updated data to parent
        setEmployee({
            name: '',
            role: '',
            department: '',
            src: '',
        });
    }; 

  return (
    <div className="bg-white shadow-lg rounded-xl p-6 max-w-md mx-auto mt-6">
      <h2 className="text-xl font-semibold mb-4 text-center">
        {employeeData ? "Edit Employee" : "Add Employee"}
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={employee.name}
          onChange={handleChange}
          className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
          required
        />

        <input
          type="text"
          name="role"
          placeholder="Role"
          value={employee.role}
          onChange={handleChange}
          className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
          required
        />

        <input
          type="text"
          name="department"
          placeholder="Department"
          value={employee.department}
          onChange={handleChange}
          className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
          required
        /> 

        {/* Buttons */}
        <div className="flex justify-between mt-3">
          <button
            type="submit"
            className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-all"
          >
            {employeeData ? "Update" : "Add"}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400 transition-all"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default EmployeeForm