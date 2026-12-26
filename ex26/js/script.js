const form = document.getElementById("frmClb");
const resultBox = document.getElementById("ketQua");
form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }