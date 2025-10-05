import axios from "axios"

const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "https://resumerag-backend-m7sk.onrender.com/api",
  withCredentials: false,
})

function setAuthHeader(token) {
  if (token) {
    client.defaults.headers.common["Authorization"] = `Bearer ${token}`
  } else {
    delete client.defaults.headers.common["Authorization"]
  }
}

async function login(email, password) {
  const { data } = await client.post("/auth/login", { email, password })
  return data
}

async function signup(name, email, password) {
  const { data } = await client.post("/auth/signup", { name, email, password })
  return data
}

async function me() {
  const { data } = await client.get("/auth/me")
  return data
}

export const api = {
  setToken: setAuthHeader,
  login,
  signup,
  me,
}

export async function fetchHealth() {
  const { data } = await client.get("/health")
  return data
}

export async function listResumes() {
  const { data } = await client.get("/resumes")
  return data
}

export async function uploadResume({ name, email, skills, file, text }) {
  const form = new FormData()
  form.append("name", name)
  if (email) form.append("email", email)
  if (skills) form.append("skills", skills)
  if (file) form.append("file", file)
  if (text) form.append("text", text)
  const { data } = await client.post("/resumes", form, {
    headers: { "Content-Type": "multipart/form-data" },
  })
  return data
}

export async function searchResumes({ queryText, jobId, topK = 10 }) {
  const { data } = await client.post("/resumes/search", { queryText, jobId, topK })
  return data
}

export async function listJobs() {
  const { data } = await client.get("/jobs")
  return data
}

export async function createJob({ title, company, description }) {
  const { data } = await client.post("/jobs", { title, company, description })
  return data
}

export async function getJobMatches(jobId, topK = 10) {
  const { data } = await client.get(`/jobs/${jobId}/matches`, { params: { topK } })
  return data
}
