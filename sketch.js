document.addEventListener("DOMContentLoaded", () => {
  const dataContainer = document.getElementById("data");

  function getData() {
    db.collection("log")
      .orderBy("date", "desc")
      .get()
      .then((querySnapshot) => {
        dataContainer.innerHTML = "";

        querySnapshot.forEach((doc) => {
          displayCard(doc);
        });
      })
      .catch((error) => {
        console.error("Error getting documents:", error);
      });
  }

  function displayCard(doc) {
    const data = doc.data();

    const card = document.createElement("div");
    card.className = "photo-card";

    const img = document.createElement("img");
    img.src = data.image;
    img.alt = "Captured Image";

    // delete click
    card.addEventListener("click", () => {
      card.classList.add("deleting");

      setTimeout(() => {
        db.collection("log").doc(doc.id).delete()
          .then(() => {
            // IMPORTANT: keep element, just hide it
            card.classList.remove("deleting");
            card.classList.add("deleted");
          })
          .catch((err) => {
            console.error("Error deleting:", err);
            card.classList.remove("deleting");
          });
      }, 300);
    });

    card.appendChild(img);

    dataContainer.appendChild(card);
  }

  getData();
});