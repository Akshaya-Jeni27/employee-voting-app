import "./EmployeeCard.css";

function EmployeeCard({ name, votes, image, onVote }) {
  return (
    <div className="employee-card">
      <img src={image} alt={name} className="employee-img" />
      <h2>{name}</h2>
      <p>Votes: {votes}</p>
      <button onClick={onVote}>Vote</button>
    </div>
  );
}

export default EmployeeCard;
