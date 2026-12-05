const CLIENT_ID = "635159703383-gnge3od28rhpjqvfd64oeckaap0uok7a.apps.googleusercontent.com";
let tokenClient;

window.onload = function () {
  if (typeof google !== 'undefined') {
    tokenClient = google.accounts.oauth2.initTokenClient({
      client_id: CLIENT_ID,
      scope: 'https://www.googleapis.com/auth/userinfo.email https://www.googleapis.com/auth/userinfo.profile',
      callback: async (tokenResponse) => {
        if (tokenResponse && tokenResponse.access_token) {
          await ambilDataProfil(tokenResponse.access_token);
        }
      },
    });
  }
};

function loginGoogle() {
  if (tokenClient) {
    tokenClient.requestAccessToken({ prompt: 'select_account' });
  } else {
    console.warn('Google Identity Services belum siap, silakan coba sesaat lagi.');
  }
}

async function ambilDataProfil(accessToken) {
  try {
    const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
      headers: {
        Authorization: `Bearer ${accessToken}`
      }
    });

    if (!res.ok) throw new Error("Gagal mengambil data profil");

    // contoh hasilnya
    /* {
      "sub": "110169484474386276334",
      "name": "Budi Santoso",
      "given_name": "Budi",
      "family_name": "Santoso",
      "picture": "https://googleusercontent.com...",
      "email": "budi@perusahaan.com",
      "email_verified": true,
      "hd": "perusahaan.com"
    } */

    const userData = await res.json();
    localStorage.setItem('userInfo', JSON.stringify(userData));
    window.location.replace('./');

  } catch (error) {
    console.error('Error Login:', error);
  }
}
