const API_BASE = '/api';

async function fetchJSON(url) {
  const res = await fetch(`${API_BASE}${url}`);
  if (!res.ok) throw new Error(`API ${res.status}: ${res.statusText}`);
  const data = await res.json();
  // Unwrap DRF paginated responses
  if (data && typeof data === 'object' && Array.isArray(data.results)) {
    return data.results;
  }
  return data;
}

export async function getSiteSettings() {
  return fetchJSON('/site-settings/');
}

export async function getNavLinks() {
  return fetchJSON('/nav-links/');
}

export async function getSocialLinks() {
  return fetchJSON('/social-links/');
}

export async function getFooterLinks() {
  return fetchJSON('/footer-links/');
}

export async function getPageContent(pageSlug) {
  return fetchJSON(`/page-content/?page_slug=${pageSlug}`);
}

export async function getServices() {
  return fetchJSON('/services/');
}

export async function getProjects(featured) {
  const qs = featured !== undefined ? `?is_featured=${featured}` : '';
  return fetchJSON(`/projects/${qs}`);
}

export async function getProcessSteps() {
  return fetchJSON('/process-steps/');
}

export async function getTeamMembers() {
  return fetchJSON('/team-members/');
}

export async function getTestimonials(featured) {
  const qs = featured !== undefined ? `?is_featured=${featured}` : '';
  return fetchJSON(`/testimonials/${qs}`);
}

export async function getEstatePrinciples() {
  return fetchJSON('/estate-principles/');
}

export async function getOfficeLocations() {
  return fetchJSON('/office-locations/');
}

export async function getProjectNatureOptions() {
  return fetchJSON('/project-nature-options/');
}

export async function submitContact(data) {
  const res = await fetch(`${API_BASE}/contact-submissions/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || 'Submission failed');
  }
  return res.json();
}
