// Funciones de utilidad para autenticación
export const validateCredentials = (username, password) => {
  if (username === 'admin' && password === 'admin') {
    return { username, name: 'Administrador', role: 'Administrador' };
  }
  if (username === 'usuario' && password === 'usuario') {
    return { username, name: 'Usuario', role: 'Usuario' };
  }
  return null;
};

export const storeUser = (user) => {
  localStorage.setItem('ass-promesa-user', JSON.stringify(user));
  localStorage.setItem('ass-promesa-auth', 'true');
};

export const removeUser = () => {
  localStorage.removeItem('ass-promesa-user');
  localStorage.removeItem('ass-promesa-auth');
};

export const getUser = () => {
  const user = localStorage.getItem('ass-promesa-user');
  return user ? JSON.parse(user) : null;
};

export const isAuthenticated = () => {
  return localStorage.getItem('ass-promesa-auth') === 'true';
};