
const API_BASE_URL = "http://localhost:8081";

export const loginUser=async(email, password)=> {
  console.log("bfdjfbjdfbkdb")
//   try {


    console.log("Before test login ",JSON.stringify({ email, password }))

    const response = await fetch(`${API_BASE_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    // ✅ Just console the response JSON (for debugging)
    console.log("Login API JSON Response:", data);

    // if (!response.ok) {
    //   throw new Error(`HTTP error! Status: ${response.status}`);
    // }
    // console.log("test",response,"and", response.json())
    if (data.responseData) {
      localStorage.setItem("token", data.responseData.token);
    //   console.log("testssssss")
      console.log("Token stored successfully:", data.responseData.token);
    } else {
      console.warn("No token found in response!");
    }

    return data;
//   } catch (error) {
//     console.error("Login API Error:", error);
//     throw error;
//   }
}
// const API_BASE_URL = "http://localhost:8081"; // adjust if needed

export const registerUser = async (userData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      const err = await response.text();
      throw new Error(err || "Registration failed");
    }

    return await response.json();
  } catch (error) {
    console.error("Register Error:", error);
    throw error;
  }
};

