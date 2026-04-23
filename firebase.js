var config = {
    apiKey: "AIzaSyCKXogedI2eY9vx_SuhrA2OP_VaLeHpe3s",
    authDomain: "photodiary-e8aec.firebaseapp.com",
    projectId: "photodiary-e8aec",
    storageBucket: "photodiary-e8aec.firebasestorage.app",
    messagingSenderId: "279678695401",
    appId: "1:279678695401:web:010c70eb4afa9dffe03d78"
  };
  
  firebase.initializeApp(config)
 
window.db = firebase.firestore();
window.storage = firebase.storage();


  