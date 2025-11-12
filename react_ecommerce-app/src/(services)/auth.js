// // src/services/authService.js
// import axios from "axios";

// const API_BASE_URL = "http://localhost:8080"; // Replace with your backend URL

// // ✅ Login API call
// export async function loginUser(username, password) {
//   try {
//     const response = await axios.post(`${API_BASE_URL}/login`, {
//       username,
//       password,
//     });
//     return response.data;
//   } catch (error) {
//     console.error("Login failed:", error);
//     throw error;
//   }
// }

// // ✅ Logout API (if backend supports it)
// export async function logoutUser() {
//   try {
//     const response = await axios.post(`${API_BASE_URL}/logout`);
//     return response.data;
//   } catch (error) {
//     console.error("Logout failed:", error);
//     throw error;
//   }
// }
const API_BASE_URL = "http://localhost:8081";

export const loginUser=async(email, password)=> {
//   try {
   const payload = { email,password };
    console.log("Login API Payload:", payload);
//  const payload = { username, password };
    console.log("Login API Payload:", payload);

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
