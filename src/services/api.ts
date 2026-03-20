interface AuthData {
  email: string;
  password: string;
  name?: string;
  cmf_password?: string;
}

interface ApiResponse {
  status: boolean;
  message: string;
  msg_type: string;
  user?: any;
  [key: string]: any; // for any extra data from PHP
}

// ✅ Register
export const registerUser = async (data: AuthData): Promise<ApiResponse> => {
  const response = await fetch("http://localhost/STMS-api/register.php", {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return response.json();
};

// ✅ Login
export const loginUser = async (data: AuthData): Promise<ApiResponse> => {
  const response = await fetch("http://localhost/STMS-api/login.php", {
    method: "POST",
    headers: {
      // ❗ FIXED TYPO: application/json
      "content-type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return response.json();
};