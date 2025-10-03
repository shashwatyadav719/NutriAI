import api from "./axios"

export const signupUser = async(data) => {
    const res = await api.post("/auth/signup",data);
    return res.data
}


export const loginUser = async(data) => {
    const res = await api.post("/auth/login",data);
    return res.data  
}

export const forgotPassword = async (data) => {
  const res =  await api.post("/auth/forget-password", data);
  return res.data
};

export const resetPassword = async (data) => {
  const res =  await api.post("/auth/reset-password", data);
  return res.data
};