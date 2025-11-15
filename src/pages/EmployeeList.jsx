/**
 * EmployeeList Component
 * ----------------------
 * Main container component that manages the entire employee directory logic.
 * 
 * Responsibilities:
 * - Stores and manages employee data (CRUD operations)
 * - Integrates SearchBar, EmployeeCard, and EmployeeForm components
 * - Filters employees based on search input
 * - Handles Add Employee and Edit Employee modes
 * - Persists data in localStorage for long-term storage
 * 
 * State Variables:
 * @state {Object} searchData - Controls search filter fields (name, department)
 * @state {Object|null} editingEmployee - Holds employee data being edited
 * @state {boolean} isAdding - Indicates when Add Employee form is active
 * @state {Array<Object>} employees - List of all employees (stored in localStorage)
 * 
 * Functions:
 * @function handleSearch - Updates search fields from SearchBar component
 * @function handleEdit - Opens edit mode for a selected employee
 * @function handleSave - Saves updated or newly added employee to state
 * @function handleDelete - Removes employee by ID
 * @function handleCancel - Closes form without saving
 * 
 * Children Components:
 * - <SearchBar /> : Handles input for search filters
 * - <EmployeeForm /> : Used for both Add + Edit modes
 * - <EmployeeCard /> : Displays individual employee information
 */

import React, { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import EmployeeCard from "../components/EmployeeCard";
import EmployeeForm from "../components/EmployeeForm";

const EmployeeList = () => {
  // data which will be coming from searchBar component
  const [searchData, setSearchData] = useState({
    name: "",
    department: "",
  });

  const [editingEmployee, setEditingEmployee] = useState(null);
  const [isAdding, setIsAdding] = useState(false);

  // using local storage to persist data
  const [employees, setEmployees] = useState(() => {
    const saved = localStorage.getItem("employees");
    return saved
      ? JSON.parse(saved)
      : // Dummy employee data for testing only
        [
          {
            id: 1,
            name: "John Doe",
            role: "Frontend Developer",
            department: "Engineering",
          },
          {
            id: 2,
            name: "Riya Sharma",
            role: "UI Designer",
            department: "Design",
          },
          {
            id: 3,
            name: "Amit Patel",
            role: "Backend Developer",
            department: "Engineering",
          },
          {
            id: 4,
            name: "Sneha Gupta",
            role: "HR Manager",
            department: "Human Resources",
    
          },
          {
            id: 5,
            name: "Karan Mehta",
            role: "QA Engineer",
            department: "Quality Assurance",
            
          },
          {
            id: 6,
            name: "Pooja Desai",
            role: "Product Manager",
            department: "Management",
            
          },
          {
            id: 7,
            name: "Arjun Nair",
            role: "DevOps Engineer",
            department: "Infrastructure",
            
          },
          {
            id: 8,
            name: "Meena Reddy",
            role: "Recruiter",
            department: "Human Resources",
            
          },
          {
            id: 9,
            name: "Rohit Kumar",
            role: "Full Stack Developer",
            department: "Engineering",
          
          },
          {
            id: 10,
            name: "Anita Pillai",
            role: "UX Researcher",
            department: "Design",
            
          },
        ];
  });

  // saves employee data on save
  useEffect(() => {
    localStorage.setItem("employees", JSON.stringify(employees));
  }, [employees]);

  // Helper function to update search data from SearchBar component
  const handleSearch = (e) => {
    setSearchData(e);
  };

  //Actual logic to filter employees based on search data
  const filteredEmployees = employees.filter(
    (emp) =>
      emp.name.toLowerCase().includes(searchData.name.toLowerCase()) &&
      emp.department.toLowerCase().includes(searchData.department.toLowerCase())
  );

  // handle edit
  const handleEdit = (employee) => {
    setEditingEmployee(employee);
    setIsAdding(false);
  };

  const handleSave = (updatedEmployee) => {
    setEmployees((prevEmployees) => {
      // if editing existing
      if (editingEmployee) {
        return prevEmployees.map((emp) =>
          emp.id === editingEmployee.id ? { ...emp, ...updatedEmployee } : emp
        );
      }
      // if adding new
      return [
        ...prevEmployees,
        { ...updatedEmployee, id: prevEmployees.length + 1 },
      ];
    });

    setEditingEmployee(null); //  close the form
    setIsAdding(false);
  };

  const handleDelete = (id) => {
    setEmployees((prev) => prev.filter((emp) => emp.id !== id));
  };

  // cancel editing
  const handleCancel = () => {
    setEditingEmployee(null);
    setIsAdding(false);
  };

  return (
    <div style={{ padding: "2rem" }}>
      <SearchBar onSearch={handleSearch} />

      {/* ➕ Add Employee Button */}
      {!editingEmployee && !isAdding && (
        <div className="flex justify-center mt-4">
          <button
            onClick={() => {
              setIsAdding(true);
              setEditingEmployee(null);
            }}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-all"
          >
            + Add Employee
          </button>
        </div>
      )}

      {/* 🧾 Conditional Form Rendering */}
      {editingEmployee || isAdding ? (
        <EmployeeForm
          employeeData={editingEmployee}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      ) : (
        <>
          {/* Employee Cards */}
          <div
            className="employee-card-grid"
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "1.5rem",
              marginTop: "1.5rem",
            }}
          >
            {filteredEmployees.length > 0 ? (
              filteredEmployees.map((emp) => (
                <EmployeeCard
                  key={emp.id}
                  employee={emp}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))
            ) : (
              <p>No employees found.</p>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default EmployeeList;
