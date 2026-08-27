const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, options);
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(body.detail || 'The study service could not complete the request.');
  }
  return body;
}

export function uploadDocument(file) {
  const formData = new FormData();
  formData.append('file', file);
  return request('/upload', { method: 'POST', body: formData });
}

export function queryStudyBuddy(query, mode = 'strict', questionCount = 10, style = null) {
  return request('/query', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, mode, question_count: questionCount, style }),
  });
}

export function clearDocuments() {
  return request('/documents', { method: 'DELETE' });
}

export function getDocuments() {
  return request('/documents');
}

export function generateStudyPlan(options) {
  return request('/study-plan', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(options),
  });
}

export function evaluateQuiz(quiz, answers) {
  return request('/quiz/evaluate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ quiz, answers }),
  });
}
