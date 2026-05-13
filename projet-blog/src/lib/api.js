const API_URL = 'http://localhost:3002'

const getToken = () => localStorage.getItem('token')

// AUTH
export const register = (data) =>
  fetch(`${API_URL}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(res => res.json())

export const login = (data) =>
  fetch(`${API_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(res => res.json())

// ARTICLES
export const getArticles = () =>
  fetch(`${API_URL}/articles`).then(res => res.json())

export const getArticle = (id) =>
  fetch(`${API_URL}/articles/${id}`).then(res => res.json())

export const createArticle = (data) =>
  fetch(`${API_URL}/articles`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${getToken()}`
    },
    body: JSON.stringify(data)
  }).then(res => res.json())

export const updateArticle = (id, data) =>
  fetch(`${API_URL}/articles/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${getToken()}`
    },
    body: JSON.stringify(data)
  }).then(res => res.json())

export const deleteArticle = (id) =>
  fetch(`${API_URL}/articles/${id}`, {
    method: 'DELETE',
    headers: { 'Authorization': `Bearer ${getToken()}` }
  }).then(res => res.json())