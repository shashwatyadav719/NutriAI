import api from "./api/axios"; 

api.get("/").then(res => console.log(res.data)).catch(err=>console.log(err)) ;