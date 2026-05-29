import React, { useEffect, useState } from "react";

function FilterEffect() {
  const [users, setUsers] = useState([]);
  const [filter, setFilter] = useState("");

  // Refetch when filter changes
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => {
        const filteredUsers = data.filter((user) =>
          user.name.toLowerCase().includes(filter.toLowerCase()),
        );

        setUsers(filteredUsers);
      })
      .catch((error) => console.log(error));
  }, [filter]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Filter Users</h1>

      <input
        type="text"
        placeholder="Search user..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        style={{
          padding: "8px",
          width: "250px",
          marginBottom: "20px",
        }}
      />

      {users.map((user) => (
        <div
          key={user.id}
          style={{
            border: "1px solid black",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <h3>{user.name}</h3>
          <p>{user.email}</p>
        </div>
      ))}
    </div>
  );
}

export default FilterEffect;
