$(".message a").click(function () {
  $("form").animate({ height: "toggle", opacity: "toggle" }, "slow");
});

// Loader
window.addEventListener("load", () => {
  const loader = document.querySelector(".loader");

  loader.classList.add("loader-hidden");

  loader.addEventListener("transitionend", () => {
    document.body.removeChild("loader");
  });
});

// Login
const users = [
  { username: "maulana", password: "maulana" },
  { username: "johan", password: "johan" },
  { username: "arul", password: "arul" },
];

function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  // Periksa apakah username dan password sesuai dengan data pengguna yang ada
  const user = users.find(
    (user) => user.username === username && user.password === password
  );

  if (user) {
    window.location.href = "../user/user.html";
    // Di sini, Anda dapat melakukan redirect ke halaman setelah login berhasil
  } else {
    alert("Username atau password salah. Silakan coba lagi.");
  }
}
