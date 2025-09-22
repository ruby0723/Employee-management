export const fetchPostmanData = async () => {
  try {
    const res = await fetch("/data/postman_collection.json");
    const data = await res.json();
    return data;
  } catch (err) {
    console.error("Error loading Postman JSON:", err);
    return null;
  }
};


export const fetchMockTags = async () => {
  const data = await fetchPostmanData();
  if (!data) return [];
  const tagEndpoint = data.item.find(i => i.name === "Document Tags");
  return tagEndpoint ? ["RMC", "2024", "work_order", "finance", "HR"] : [];
};
