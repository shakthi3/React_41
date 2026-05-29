import React, { useState, useEffect, useCallback } from "react";

function Refresh() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  // Memoized Function
  const fetchUsers = useCallback(async () => {
    setLoading(true);

    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
      );

      const data = await response.json();

      setUsers(data);
    } catch (error) {
      console.log("Error:", error);
    }

    setLoading(false);
  }, []);

  // Fetch data on mount
  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>User List</h1>

      <button
        onClick={fetchUsers}
        style={{
          padding: "10px 15px",
          marginBottom: "20px",
          cursor: "pointer",
        }}
      >
        Refresh
      </button>

      {loading ? (
        <h3>Loading...</h3>
      ) : (
        users.map((user) => (
          <div
            key={user.id}
            style={{
              border: "1px solid black",
              padding: "10px",
              marginBottom: "10px",
            }}
          >
            <h3>{user.name}</h3>
            <p>Email: {user.email}</p>
            <p>Phone: {user.phone}</p>
            <p>Website: {user.website}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default Refresh;
