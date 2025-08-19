import { useState } from "react";
import EmployeeCard from "./components/EmployeeCard";
import "./App.css";

function App() {
  const [votes, setVotes] = useState({
    Alice: 0,
    Bob: 0,
    Charlie: 0,
  });

  const employees = [
    { name: "Alice", image: "https://i.pravatar.cc/150?img=1" },
    { name: "Bob", image: "https://i.pravatar.cc/150?img=2" },
    { name: "Charlie", image: "https://i.pravatar.cc/150?img=3" },
  ];

  const handleVote = (name) => {
    setVotes({ ...votes, [name]: votes[name] + 1 });
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>🗳️ Employee Voting App</h1>
      <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap" }}>
        {employees.map((emp) => (
          <EmployeeCard
            key={emp.name}
            name={emp.name}
            image={emp.image}
            votes={votes[emp.name]}
            onVote={() => handleVote(emp.name)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
