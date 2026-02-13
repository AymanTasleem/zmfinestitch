// Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyBcvJAN5U6g-FDFI0OjJa4Tq8ICru1fMZw",
    authDomain: "zm-finestitch.firebaseapp.com",
    databaseURL: "https://zm-finestitch-default-rtdb.firebaseio.com",
    projectId: "zm-finestitch",
    storageBucket: "zm-finestitch.firebasestorage.app",
    messagingSenderId: "629277017170",
    appId: "1:629277017170:web:d7ee8da131179e7dab0b8b"
  };

  // Initialize Firebase
  firebase.initializeApp(firebaseConfig);
  const database = firebase.database();