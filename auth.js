const API = 'https://niji-backend.onrender.com';

window.getUser = async function () {
  const res = await fetch(API + '/auth/me', {
    credentials: 'include'
  });

  if (!res.ok) return null;

  return await res.json();
};

window.requireAuth = async function () {
  const user = await getUser();

  if (!user) {
    window.location.href = '/login.html';
    return null;
  }

  return user;
};

window.logout = async function () {
  await fetch(API + '/auth/logout', {
    method: 'POST',
    credentials: 'include'
  });

  window.location.href = '/login.html';
};