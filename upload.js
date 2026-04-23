function uploadPhoto() {
  const file = document.getElementById("imageFile").files[0];
  const caption = document.getElementById("caption").value;

  if (!file) {
    alert("Please select a file");
    return;
  }

  const storageRef = storage.ref("photos/" + Date.now() + "_" + file.name);

  storageRef.put(file)
    .then(snapshot => snapshot.ref.getDownloadURL())
    .then(url => {
      return db.collection("log").add({
        image: url,
        caption: caption,
        date: firebase.firestore.FieldValue.serverTimestamp()
      });
    })
    .then(() => {
      console.log("Upload successful");
    })
    .catch(err => {
      console.error("Upload failed:", err);
    });
}