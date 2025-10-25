const API = 'http://localhost:3000';

document.getElementById('loginForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();

  try {
    const res = await fetch(`${API}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });

    const data = await res.json();
    if (!res.ok || !data.ok) {
      return Swal.fire({ title: 'Login fallido', text: data.message || 'Credenciales incorrectas', icon: 'error' });
    }

    Swal.fire({ title: 'Login correcto', text: `Bienvenido ${data.user.username}`, icon: 'success' });
  } catch (err) {
    Swal.fire({ title: 'Error', text: 'No se pudo conectar con la API', icon: 'error' });
  }
});

document.getElementById('btnUsers')?.addEventListener('click', async () => {
  try {
    const res = await fetch(`${API}/users`);
    const data = await res.json();
    document.getElementById('usersOut').textContent = JSON.stringify(data, null, 2);
    Swal.fire({ title: 'Usuarios', text: `Total: ${data.total}`, icon: 'info' });
  } catch (err) {
    Swal.fire({ title: 'Error', text: 'No se pudo obtener usuarios', icon: 'error' });
  }
});
