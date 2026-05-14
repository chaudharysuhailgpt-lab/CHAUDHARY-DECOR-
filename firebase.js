const firebaseConfig = {
  apiKey: "AIzaSyCOow6Q-QsoJBHyL0ba8ZtT-nFQHy2WEe8",
  authDomain: "work-management-67705.firebaseapp.com",
  databaseURL: "https://work-management-67705-default-rtdb.firebaseio.com/",
  projectId: "work-management-67705",
  storageBucket: "work-management-67705.firebasestorage.app",
  messagingSenderId: "652296640639",
  appId: "1:652296640639:web:e8d807187c49e6a791074a",
  measurementId: "G-DRRG9BSCPR"
};

firebase.initializeApp(firebaseConfig);

const db = firebase.database();

window.db = db;

console.log("Realtime Database Connected ✅");