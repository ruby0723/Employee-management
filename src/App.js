import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Login from "./components/Login";
import Admin from "./components/Admin";
import FileUpload from "./components/FileUpload";
import FileSearch from "./components/FileSearch";

function App() {
  return (
    <Router>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">DMS</Link>
          <div className="navbar-nav">
            <Link className="nav-link" to="/login">Login</Link>
            <Link className="nav-link" to="/admin">Admin</Link>
            <Link className="nav-link" to="/upload">Upload</Link>
            <Link className="nav-link" to="/search">Search</Link>
          </div>
        </div>
      </nav>

      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/upload" element={<FileUpload />} />
          <Route path="/search" element={<FileSearch />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
