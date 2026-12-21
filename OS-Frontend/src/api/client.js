import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5001";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

export const setAuthToken = (token) => {
  if (typeof token === "string" && token) {
    apiClient.defaults.headers.common.Authorization = `Bearer ${token}`;
    localStorage.setItem("os_auth_token", token);
  } else {
    delete apiClient.defaults.headers.common.Authorization;
    localStorage.removeItem("os_auth_token");
  }
};

apiClient.interceptors.request.use((config) => {
  const storedToken = localStorage.getItem("os_auth_token");
  if (storedToken && !config.headers.Authorization) {
    config.headers.Authorization = `Bearer ${storedToken}`;
  }
  return config;
});

export const api = {
  login: (payload) => apiClient.post("/login", payload),
  logout: () => apiClient.post("/logout"),
  register: (payload) => apiClient.post("/userRegister", payload),
  profile: () => apiClient.get("/getUser"),

  blogs: () => apiClient.get("/getBlog"),
  addBlog: (formData) => apiClient.post("/addBlog", formData),
  editBlog: (id, formData) => apiClient.patch(`/editBlog/${id}`, formData),
  deleteBlog: (id) => apiClient.delete(`/DeleteBlog/${id}`),

  events: () => apiClient.get("/getEvent"),
  addEvent: (formData) => apiClient.post("/addEvent", formData),
  editEvent: (id, formData) => apiClient.patch(`/editEvent/${id}`, formData),
  deleteEvent: (id) => apiClient.delete(`/DeleteEvent/${id}`),

  students: () => apiClient.get("/getStudents"),
  instructors: () => apiClient.get("/getInstructor"),
  management: () => apiClient.get("/getManagement"),
  deleteStudent: (id) => apiClient.delete(`/deleteStudent/${id}`),
  deleteManagement: (id) => apiClient.delete(`/DeleteManagement/${id}`),
  deleteInstructor: (id) => apiClient.get(`/deleteInstructor/${id}`),
  editManagement: (id, payload) =>
    apiClient.patch(`/editManagement/${id}`, payload),
  saveAssessmentRecord: (id, payload) =>
    apiClient.patch(`/editManagement/${id}`, payload),

  submitVolunteer: (payload) => apiClient.post("/volunteers", payload),
  allVolunteers: () => apiClient.get("/getAllVolunteers"),
  volunteerDetails: (id) => apiClient.get(`/getVolunteerDetails/${id}`),
  deleteVolunteer: (id) => apiClient.delete(`/deleteVolunteer/${id}`),

  submitCareerQuiz: (payload) => apiClient.post("/CareerQuiz", payload),
  allCareerQuiz: () => apiClient.get("/getAllCareerQuiz"),
  careerQuizDetails: (id) => apiClient.get(`/getCareerQuizDetails/${id}`),
  deleteCareerQuiz: (id) => apiClient.delete(`/deleteCareerQuiz/${id}`),

  submitContact: (payload) => apiClient.post("/contact", payload),
  allContact: () => apiClient.get("/getAllContact"),
  contactDetails: (id) => apiClient.get(`/getContactDetails/${id}`),
  deleteContact: (id) => apiClient.delete(`/deleteContact/${id}`),
};
