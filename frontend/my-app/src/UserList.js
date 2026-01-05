function UserList({ users }) {
  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>
          {user.name} - {user.city}
        </li>
      ))}
    </ul>
  );
}

export default UserList;
