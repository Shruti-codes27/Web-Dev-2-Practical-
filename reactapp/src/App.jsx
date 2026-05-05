// // que 1
// import React from "react";
// import Child from "./Child";

// function App() {
//   const name = "Shruti";
//   const age = 18;

//   return (
//     <div>
//       <h1>Parent Component</h1>

//       <Child name={name} age={age} />
//     </div>
//   );
// }

// export default App;





// que 2
import React, { useState, useEffect } from "react";

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <div>
      <h1>User List</h1>

      {users.map((user) => (
        <div key={user.id}>
          <p>Username: {user.username}</p>
          <p>Email: {user.email}</p>
          <hr/>
        </div>
      ))}
    </div>
  );
}

export default App;