import { useState, useEffect } from "react";
import { uploadFile } from "../api";
import { fetchMockTags } from "../mockApi";

function FileUpload() {
  const token = localStorage.getItem("token");
  const [file, setFile] = useState(null);
  const [date, setDate] = useState("");
  const [major, setMajor] = useState("Personal");
  const [minor, setMinor] = useState("");
  const [tags, setTags] = useState([]);
  const [newTag, setNewTag] = useState("");
  const [remarks, setRemarks] = useState("");
  const [options, setOptions] = useState([]);
  const [existingTags, setExistingTags] = useState([]);

  useEffect(() => {
    setOptions(major === "Personal" ? ["John", "Tom", "Emily"] : ["Accounts", "HR", "IT", "Finance"]);
    fetchMockTags().then(setExistingTags);
  }, [major]);

  const handleSubmit = async () => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("data", JSON.stringify({
      major_head: major,
      minor_head: minor,
      document_date: date,
      document_remarks: remarks,
      tags: tags.map(t => ({ tag_name: t })),
      user_id: "testuser"
    }));
    await uploadFile(token, formData);
    alert("File uploaded!");
  };

  return (
    <div className="card p-4">
      <h3>Upload File</h3>
      <input type="file" className="form-control my-2" onChange={(e) => setFile(e.target.files[0])} />
      <input type="date" className="form-control my-2" value={date} onChange={(e) => setDate(e.target.value)} />

      <select className="form-select my-2" value={major} onChange={(e) => setMajor(e.target.value)}>
        <option>Personal</option>
        <option>Professional</option>
      </select>

      <select className="form-select my-2" value={minor} onChange={(e) => setMinor(e.target.value)}>
        <option value="">Select...</option>
        {options.map(o => <option key={o}>{o}</option>)}
      </select>

      <div className="my-2">
        <input className="form-control" placeholder="Add Tag" value={newTag}
          onChange={(e) => setNewTag(e.target.value)} />
        <button className="btn btn-secondary w-100 mt-1"
          onClick={() => { if(newTag) { setTags([...tags, newTag]); setNewTag(""); } }}>Add Tag</button>
        <div className="mt-2">
          {tags.map((t, i) => <span key={i} className="badge bg-info mx-1">{t}</span>)}
        </div>
      </div>

      <textarea className="form-control my-2" placeholder="Remarks"
        value={remarks} onChange={(e) => setRemarks(e.target.value)} />

      <button className="btn btn-success w-100" onClick={handleSubmit}>Upload</button>
    </div>
  );
}

export default FileUpload;
