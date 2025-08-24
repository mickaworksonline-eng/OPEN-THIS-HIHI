function checkPassword() {
  const input = document.getElementById("passwordInput").value;
  if(input === "042825") {
    document.getElementById("passwordScreen").classList.add("hidden");
    document.getElementById("mainContent").classList.remove("hidden");

    // Play music
    const song = document.getElementById("song");
    song.play().catch(() => {
      console.log("Autoplay blocked by browser, user needs to interact.");
    });

  } else {
    alert("Wrong password 😢");
  }
}
