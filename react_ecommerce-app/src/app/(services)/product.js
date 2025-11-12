export const getProducts = async () => {
  const token = localStorage.getItem("token");
  console.log("Stored Token:", token);

  const response = await fetch("http://localhost:8081/products", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
    },
  });

  console.log("Raw response:", response);

  // ✅ Check if response body is empty before parsing
  const text = await response.text();
  if (!text) {
    console.warn("Empty response body!");
    return [];
  }

  // ✅ Parse JSON safely
  const data = JSON.parse(text);
  console.log("Parsed JSON data:", data);

  return data;
};
