window.logout = function () {
  localStorage.removeItem('userInfo');
  window.currentUser = null;
  window.location.replace('./auth.html');
};

(function () {
  const userInfo = localStorage.getItem('userInfo');
  if (!userInfo) {
    window.logout();
    return;
  }

  try {
    const user = JSON.parse(userInfo);
    const isValid =
      user &&
      typeof user.sub === 'string' && user.sub.trim() !== '' &&
      typeof user.email === 'string' && user.email.includes('@') &&
      user.email_verified === true;
    if (!isValid) {
      window.logout();
      return;
    }
    window.currentUser = user;
  } catch (e) {
    window.logout();
  }
})()
