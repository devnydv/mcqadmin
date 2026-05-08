// ============================================================
//  api.js  –  All Supabase REST API calls
// ============================================================

import { SUPABASE_URL, HEADERS, TABLES } from './config.js';

// ── helpers ────────────────────────────────────────────────

async function req(endpoint, options = {}) {
  const url = `${SUPABASE_URL}/rest/v1/${endpoint}`;
  const res = await fetch(url, { headers: HEADERS, ...options });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || `HTTP ${res.status}`);
  }
  if (res.status === 204) return null;
  return res.json();
}

function qs(params) {
  return Object.entries(params)
    .filter(([, v]) => v !== undefined && v !== null && v !== '')
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join('&');
}

// ── COUNTS (for dashboard) ─────────────────────────────────

export async function getCounts() {
  const countHdr = { ...HEADERS, 'Prefer': 'count=exact', 'Range': '0-0' };
  const tables = [TABLES.CATEGORY, TABLES.SUBCAT, TABLES.TOPIC, TABLES.QUESTIONS];
  const results = await Promise.all(
    tables.map(t =>
      fetch(`${SUPABASE_URL}/rest/v1/${t}?select=id`, {
        headers: countHdr,
      }).then(r => parseInt(r.headers.get('content-range')?.split('/')[1] || '0', 10))
    )
  );

  return {
    categories : results[0],
    subcats    : results[1],
    topics     : results[2],
    questions  : results[3],
  };
}

// ── CATEGORY ───────────────────────────────────────────────

export async function getCategories() {
  return req(`${TABLES.CATEGORY}?select=*&order=created_at.desc`);
}

export async function createCategory(data) {
  return req(TABLES.CATEGORY, {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function updateCategory(id, data) {
  return req(`${TABLES.CATEGORY}?id=eq.${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  });
}

export async function deleteCategory(id) {
  return req(`${TABLES.CATEGORY}?id=eq.${id}`, { method: 'DELETE' });
}

// ── SUBCAT ─────────────────────────────────────────────────

export async function getSubcats(categorySlug) {
  const filter = categorySlug ? `&category=eq.${encodeURIComponent(categorySlug)}` : '';
  return req(`${TABLES.SUBCAT}?select=*&order=created_at.desc${filter}`);
}

export async function createSubcat(data) {
  return req(TABLES.SUBCAT, {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function updateSubcat(id, data) {
  return req(`${TABLES.SUBCAT}?id=eq.${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  });
}

export async function deleteSubcat(id) {
  return req(`${TABLES.SUBCAT}?id=eq.${id}`, { method: 'DELETE' });
}

// ── TOPIC ──────────────────────────────────────────────────

export async function getTopics({ category, subcat } = {}) {
  const params = [];
  if (category) params.push(`category=eq.${encodeURIComponent(category)}`);
  if (subcat)   params.push(`subcat=eq.${encodeURIComponent(subcat)}`);
  const filter = params.length ? '&' + params.join('&') : '';
  return req(`${TABLES.TOPIC}?select=*&order=created_at.desc${filter}`);
}

// export async function createTopic(data) {
//   return req(TABLES.TOPIC, {
//     method: 'POST',
//     body: JSON.stringify(data),
//   });
// }

export async function createTopic(data) {
  return req(TABLES.TOPIC, {
    method: 'POST',
    headers: { ...HEADERS, 'Prefer': 'return=representation' },  // ← add this
    body: JSON.stringify(data),
  });
}

export async function updateTopic(id, data) {
  return req(`${TABLES.TOPIC}?id=eq.${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  });
}

export async function deleteTopic(id) {
  return req(`${TABLES.TOPIC}?id=eq.${id}`, { method: 'DELETE' });
}

export async function getTopicById(id) {
  const results = await req(`${TABLES.TOPIC}?id=eq.${id}&select=*`);
  return results?.[0] || null;
}

// ── QUIZLIST ───────────────────────────────────────────────

export async function getQuizlists({ category, subcat, topic } = {}) {
  const params = [];
  if (category) params.push(`category=eq.${encodeURIComponent(category)}`);
  if (subcat)   params.push(`subcat=eq.${encodeURIComponent(subcat)}`);
  if (topic)    params.push(`topic=eq.${encodeURIComponent(topic)}`);
  const filter = params.length ? '&' + params.join('&') : '';
  return req(`${TABLES.QUIZLIST}?select=*&order=created_at.desc${filter}`);
}

export async function createQuizlist(data) {
  return req(TABLES.QUIZLIST, {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function updateQuizlist(id, data) {
  return req(`${TABLES.QUIZLIST}?id=eq.${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  });
}

export async function deleteQuizlist(id) {
  return req(`${TABLES.QUIZLIST}?id=eq.${id}`, { method: 'DELETE' });
}

// ── CONTENT ────────────────────────────────────────────────

export async function getContent({ category, subcat, topic } = {}) {
  const params = [];
  if (category) params.push(`category=eq.${encodeURIComponent(category)}`);
  if (subcat)   params.push(`subcat=eq.${encodeURIComponent(subcat)}`);
  if (topic)    params.push(`topic=eq.${encodeURIComponent(topic)}`);
  const filter = params.length ? '&' + params.join('&') : '';
  return req(`${TABLES.CONTENT}?select=*&order=created_at.desc${filter}`);
}

export async function createContent(data) {
  return req(TABLES.CONTENT, {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function updateContent(id, data) {
  return req(`${TABLES.CONTENT}?id=eq.${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  });
}

export async function deleteContent(id) {
  return req(`${TABLES.CONTENT}?id=eq.${id}`, { method: 'DELETE' });
}

// ── QUESTIONS ──────────────────────────────────────────────

export async function getQuestions({ category, subcat, topic, quizlist, search } = {}) {
  const params = [];
  if (category) params.push(`category=eq.${encodeURIComponent(category)}`);
  if (subcat)   params.push(`subcat=eq.${encodeURIComponent(subcat)}`);
  if (topic)    params.push(`topic=eq.${encodeURIComponent(topic)}`);
  if (quizlist) params.push(`quizlist=eq.${encodeURIComponent(quizlist)}`);
  if (search)   params.push(`text=ilike.*${encodeURIComponent(search)}*`);
  const filter = params.length ? '&' + params.join('&') : '';
  return req(`${TABLES.QUESTIONS}?select=*&order=created_at.desc${filter}&limit=100`);
}

export async function createQuestion(data) {
  return req(TABLES.QUESTIONS, {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function updateQuestion(id, data) {
  return req(`${TABLES.QUESTIONS}?id=eq.${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  });
}

export async function deleteQuestion(id) {
  return req(`${TABLES.QUESTIONS}?id=eq.${id}`, { method: 'DELETE' });
}





export async function getContentCount(topicSlug, category, subcat) {
  const params = [`topic=eq.${encodeURIComponent(topicSlug)}`];
  if (category) params.push(`category=eq.${encodeURIComponent(category)}`);
  if (subcat)   params.push(`subcat=eq.${encodeURIComponent(subcat)}`);

  const url = `${SUPABASE_URL}/rest/v1/${TABLES.CONTENT}?select=id&${params.join('&')}`;
  const res = await fetch(url, {
    headers: { ...HEADERS, 'Prefer': 'count=exact', 'Range': '0-0' },
  });
  return parseInt(res.headers.get('content-range')?.split('/')[1] || '0', 10);
}

export async function getQuizlistCount(topicSlug, category, subcat) {
  const params = [`topic=eq.${encodeURIComponent(topicSlug)}`];
  if (category) params.push(`category=eq.${encodeURIComponent(category)}`);
  if (subcat)   params.push(`subcat=eq.${encodeURIComponent(subcat)}`);

  const url = `${SUPABASE_URL}/rest/v1/${TABLES.QUIZLIST}?select=id&${params.join('&')}`;
  const res = await fetch(url, {
    headers: { ...HEADERS, 'Prefer': 'count=exact', 'Range': '0-0' },
  });
  return parseInt(res.headers.get('content-range')?.split('/')[1] || '0', 10);
}