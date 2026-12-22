importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js');
firebase.initializeApp({
    apiKey: "AIzaSyDre_ZPpLiYWKEVfI2YF7PxEPnSKkiDsRQ",
    authDomain: "ine-milot-7527d.firebaseapp.com",
    projectId: "ine-milot-7527d",
    storageBucket: "ine-milot-7527d.firebasestorage.app",
    messagingSenderId: "1056525328080",
    appId: "1:1056525328080:web:2b7126c135cc4dbc0b48d5",
    measurementId: "G-S3W368HXYQ"
  });
const messaging = firebase.messaging();
messaging.onBackgroundMessage(p => {
  const d = p.data || {};
  self.registration.showNotification(d.title || 'Nouveau message', { body: d.body || '', tag: d.salon || 'chat' });
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(l => l.length ? l[0].focus() : clients.openWindow('./')));
});
