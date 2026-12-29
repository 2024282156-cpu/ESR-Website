const MESSAGES = {
  login: ["Wrong username or password", "Check your details and try again.", "account.html"],
  exists: ["Account already exists", "Use another username or email, or log in.", "account.html"],
  confirm: ["Passwords do not match", "Type the same password twice.", "account.html"],
  email: ["Email not found", "Register first, or check the spelling.", "account.html"],
  empty: ["Your cart is empty", "Add an item before you purchase.", "equipment.html"]
};
const m = MESSAGES[new URLSearchParams(location.search).get("type")];
if (m) {
  document.getElementById("title").textContent = m[0];
  document.getElementById("text").textContent = m[1];
  document.getElementById("back").href = m[2];
}
