import React, { useState } from "react";
import "./App.css";

function App() {
  const initialData = [
    { name: "Avinash", email: "avinash@example.com", age: 28, role: "Developer" },
    { name: "Ramu", email: "ramu@example.com", age: 32, role: "Designer" },
    { name: "mani", email: "mani@example.com", age: 25, role: "Tester" },
    { name: "Nani", email: "nani@example.com", age: 29, role: "Manager" },
    { name: "Sita", email: "sita@example.com", age: 26, role: "HR" }

  ];

  const [data, setData] = useState(initialData);
  const [search, setSearch] = useState("");
  const [sortColumn, setSortColumn] = useState(null);
  const [sortOrder, setSortOrder] = useState("asc");
  const [visibleColumns, setVisibleColumns] = useState({
    name: true,
    email: true,
    age: true,
    role: true,
  });

  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 3;

  // 🔍 Filter by search
  const filteredData = data.filter((item) =>
    Object.values(item).some((value) =>
      value.toString().toLowerCase().includes(search.toLowerCase())
    )
  );

  //  Sort
  const handleSort = (column) => {
    const order = sortColumn === column && sortOrder === "asc" ? "desc" : "asc";
    setSortColumn(column);
    setSortOrder(order);

    const sorted = [...data].sort((a, b) => {
      if (a[column] < b[column]) return order === "asc" ? -1 : 1;
      if (a[column] > b[column]) return order === "asc" ? 1 : -1;
      return 0;
    });

    setData(sorted);
  };

  // Pagination
  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;
  const currentRows = filteredData.slice(indexOfFirstRow, indexOfLastRow);
  const totalPages = Math.ceil(filteredData.length / rowsPerPage);

  return (
    <div className="container">
      <h1>Dynamic Data Table</h1>

      {/* Search Box */}
      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setCurrentPage(1);
        }}
      />

      {/*Column Visibility */}
      <div className="columns">
        {Object.keys(visibleColumns).map((col) => (
          <label key={col}>
            <input
              type="checkbox"
              checked={visibleColumns[col]}
              onChange={() =>
                setVisibleColumns({
                  ...visibleColumns,
                  [col]: !visibleColumns[col],
                })
              }
            />
            {col.charAt(0).toUpperCase() + col.slice(1)}
          </label>
        ))}
      </div>

      {/* Table */}
      <table>
        <thead>
          <tr>
            {visibleColumns.name && (
              <th onClick={() => handleSort("name")}>
                Name {sortColumn === "name" ? (sortOrder === "asc" ? "" : "") : ""}
              </th>
            )}
            {visibleColumns.email && (
              <th onClick={() => handleSort("email")}>
                Email {sortColumn === "email" ? (sortOrder === "asc" ? "" : "") : ""}
              </th>
            )}
            {visibleColumns.age && (
              <th onClick={() => handleSort("age")}>
                Age {sortColumn === "age" ? (sortOrder === "asc" ? "" : "") : ""}
              </th>
            )}
            {visibleColumns.role && (
              <th onClick={() => handleSort("role")}>
                Role {sortColumn === "role" ? (sortOrder === "asc" ? "" : "") : ""}
              </th>
            )}
          </tr>
        </thead>

        <tbody>
          {currentRows.length > 0 ? (
            currentRows.map((row, index) => (
              <tr key={index}>
                {visibleColumns.name && <td>{row.name}</td>}
                {visibleColumns.email && <td>{row.email}</td>}
                {visibleColumns.age && <td>{row.age}</td>}
                {visibleColumns.role && <td>{row.role}</td>}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4">No matching results found</td>
            </tr>
          )}
        </tbody>
      </table>

      {/*Pagination Controls */}
      <div className="pagination">
        <button onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}>
          Prev
        </button>
        <span>
          Page {currentPage} of {totalPages}
        </span>
        <button
          onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default App;
