function Profile({ details }) {
  return (
    <>
      <h3>{details.name}</h3>
      <p>{details.city}</p>
    </>
  );
}

export default Profile;
