/**
 * SearchBar Component
 * Allows searching employees by name or department.
 * @component
 * @param {Function} onSearch - Function to send search terms to parent.
 */

import React, { useState } from "react";

const SearchBar = ({ onSearch }) => {

    //local state for search field
    const [name,setName] = useState('')
    const [department,setDepartment] = useState('')

    /**
   * Handles search input change and notifies parent.
   */
    const handleSearchChange = () =>{
        onSearch({ name, department })
    }

    return (
        <div className="flex flex-col sm:flex-row items-center justify-between bg-blend-darken shadow-md p-4 rounded-xl gap-4">
            {/* Name Search */}
            <input
                type="text"
                placeholder="Search by Name"
                value={name}
                onChange={(e) => {
                    setName(e.target.value);
                }}
                className="border border-gray-300 rounded-lg px-4 py-2 w-full sm:w-1/2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            {/* Department Search */}
            <input
                type="text"
                placeholder="Search by Department"
                value={department}
                onChange={(e) => {
                    setDepartment(e.target.value);
                }}
                className="border border-gray-300 rounded-lg px-4 py-2 w-full sm:w-1/2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
                onClick={handleSearchChange}
                className="bg-blue-600 text-white font-medium px-6 py-2 rounded-lg hover:bg-blue-700 transition-all"
            >
                Search
            </button>
        </div>
    );
};

export default SearchBar;
