const API_URL = 'api/data.json'; // usar ruta relativa para funcionar en local y en GitHub Pages

async function loadPosts() {
  try {
    const res = await fetch(API_URL, {cache: "no-store"});
    if (!res.ok) throw new Error('Error al cargar datos');
    const data = await res.json();
    const remotePosts = Array.isArray(data && data.posts) ? data.posts : [];
    renderPosts(remotePosts);
  } catch (err) {
    console.error(err);
    // Si falla la carga (ej. offline), intenta cargar desde localStorage:
    const cached = localStorage.getItem('localPosts');
    if (cached) renderPosts(JSON.parse(cached));
    else document.getElementById('posts').innerText = 'No se pudieron cargar posts.';
  }
}

function renderPosts(posts) {
  // incluir posts guardados localmente al frente
  const local = JSON.parse(localStorage.getItem('localPosts') || '[]');
  const remote = Array.isArray(posts) ? posts : [];
  const merged = [...local, ...remote];
  const container = document.getElementById('posts');
  container.innerHTML = '';
  merged.forEach(p => {
    const div = document.createElement('div');
    div.className = 'post';
    div.innerHTML = `<h3>${escapeHtml(p.title)}</h3><p>${escapeHtml(p.body)}</p>`;
    container.appendChild(div);
  });
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.innerText = text;
  return div.innerHTML;
}

// Simular creación (POST) guardando localmente en localStorage
document.getElementById('create-btn').addEventListener('click', () => {
  const title = document.getElementById('title').value.trim();
  const body = document.getElementById('body').value.trim();
  if (!title || !body) return alert('Completa título y cuerpo');
  const local = JSON.parse(localStorage.getItem('localPosts') || '[]');
  const newPost = { id: Date.now(), title, body };
  local.unshift(newPost);
  localStorage.setItem('localPosts', JSON.stringify(local));
  // Después de guardar localmente, recargar la vista combinada
  loadPosts();
  document.getElementById('title').value = '';
  document.getElementById('body').value = '';
});

// Inicializar
loadPosts();
