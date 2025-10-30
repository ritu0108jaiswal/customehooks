import React, { useState, useEffect } from "react";
import { useFetchData } from "../src/hooks/useFetchData";

function FetchUsers() {
  const {
    data: users,
    loading,
    error,
  } = useFetchData("https://jsonplaceholder.typicode.com/users");
  if (loading) {
    return <p>Data is Loading</p>;
  }
  if (error) return <p> Error in loading api</p>;
  console.log("test", users);
  return (
    <div>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            Name: {user.name} <br />
            Email: {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FetchUsers;
