import { useState } from "react";
import { searchDocuments } from "../api";
import FileResults from "./FileResults";

function FileSearch() {
  const token = localStorage.getItem("token");
  const [criteria, setCriteria] = useState({ major_head: "", minor_head: "", from_date: "", to_date: "", tags: [] });
  const [results, setResults] = useState([]);

  const handleSearch = async () => {
    const res = await searchDocuments(token, {
      ...criteria,
      start: 0,
      length: 10,
      search: { value: "" }
    });
    setResults(res.data.documents || []);
  };

  return (
    <div>
      <div className="card p-4">
        <h3>Search Documents</h3>
        <select className="form-select my-2" value={criteria.major_head} onChange={(e) => setCriteria({...criteria, major_head: e.target.value})}>
          <option value="">Select Category</option>
          <option>Personal</option>
          <option>Professional</option>
        </select>
        <input type="date" className="form-control my-2" value={criteria.from_date} onChange={(e) => setCriteria({...criteria, from_date: e.target.value})} />
        <input type="date" className="form-control my-2" value={criteria.to_date} onChange={(e) => setCriteria({...criteria, to_date: e.target.value})} />
        <input className="form-control my-2" placeholder="Enter Tags (comma separated)" 
          onChange={(e) => setCriteria({...criteria, tags: e.target.value.split(",").map(t => ({tag_name: t.trim()}))})} />
        <button className="btn btn-primary w-100" onClick={handleSearch}>Search</button>
      </div>

      <FileResults results={results} />
    </div>
  );
}

export default FileSearch;
