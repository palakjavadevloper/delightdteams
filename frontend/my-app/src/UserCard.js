function UserCard({ details: { name, city, age } }) {
  return (
    <div className="card">
      <h2>{name}</h2>
      <p>City: {city}</p>
      <p>Age: {age}</p>
    </div>
  );
}

export default UserCard;
