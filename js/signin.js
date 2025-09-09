const login = document.querySelector(".login");
function signIn() {
  login.addEventListener("click", (event) => {
    event.preventDefault();
    const enteredName=document.getElementById("username").value.trim();
    const enteredPassword=document.getElementById("password").value
    const storedName = localStorage.getItem("username");
    const storedPassword = localStorage.getItem("password");
    console.log(storedName);
    if (enteredName ===storedName && enteredPassword=== storedPassword) {
      alert("Login successful!")
        window.location.href="./dashboard.html"
    } else {
      alert("Invalid username or password ")
    }
  });
}
signIn();
