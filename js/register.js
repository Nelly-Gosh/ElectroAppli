const register = document.querySelector(".register");
function signUp() {
  register.addEventListener("click", (event) => {
    event.preventDefault();
    const fullName = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const userName = document.getElementById("username").value.trim();
    const address = document.getElementById("address").value.trim();
    const phoneNumber = document.getElementById("phonenumber").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirm_password").value;
    if (
      fullName === "" ||
      email === "" ||
      userName === "" ||
      phoneNumber === "" ||
      address === "" ||
      password === "" ||
      confirmPassword === ""
    ) {
      alert("You must fill all required fields");
      return;
    }
    if (password !== confirmPassword) {
      alert("Incorrect password");
      return;
    }
    localStorage.setItem("username", userName);
    localStorage.setItem("password", password);
    window.location.href = "./dashboard.html";
  });
}
signUp();
