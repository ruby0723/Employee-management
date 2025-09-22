function Admin() {
  return (
    <div className="card p-4">
      <h3>Create User (Static)</h3>
      <input className="form-control my-2" placeholder="Username" />
      <input type="password" className="form-control my-2" placeholder="Password" />
      <button className="btn btn-primary w-100">Create User</button>
    </div>
  );
}

export default Admin;
