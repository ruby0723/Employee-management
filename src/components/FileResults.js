function FileResults({ results }) {
  if (!results.length) return <p className="mt-3">No results found.</p>;

  return (
    <div className="mt-3">
      <h4>Search Results</h4>
      <ul className="list-group">
        {results.map((doc, i) => (
          <li key={i} className="list-group-item d-flex justify-content-between align-items-center">
            {doc.file_name || "Document"}
            <div>
              {doc.file_type === "pdf" || doc.file_type === "image" ? (
                <button className="btn btn-sm btn-info mx-1">Preview</button>
              ) : (
                <span className="text-muted mx-2">Preview Not Available</span>
              )}
              <button className="btn btn-sm btn-success">Download</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FileResults;
