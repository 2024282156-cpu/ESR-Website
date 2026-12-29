// DEMO ONLY: accounts live in this browser. A real website must check logins on a server.
const users = () => { try { return JSON.parse(localStorage.getItem("esrUsers")) || []; } catch (e) { return []; } };
const store = u => localStorage.setItem("esrUsers", JSON.stringify(u));
const hash = t => String([...t].reduce((h, c) => (h * 31 + c.charCodeAt(0)) | 0, 7));
const fail = type => location.href = "error.html?type=" + type;
const val = (f, n) => f.elements[n].value.trim();
const match = (u, id) => u.email === id.toLowerCase() || u.name.toLowerCase() === id.toLowerCase();
const panels = ["login", "register", "forgot"];
const show = id => panels.forEach(p => document.getElementById(p).hidden = p !== id);
document.querySelectorAll("[data-show]").forEach(b => b.onclick = () => show(b.dataset.show));
const say = t => { document.getElementById("message").textContent = t; show("login"); };

document.getElementById("login").onsubmit = e => {
  e.preventDefault(); const f = e.target;
  const u = users().find(x => match(x, val(f, "id")));
  if (!u || u.pass !== hash(val(f, "pass"))) return fail("login");
  say("Login successful. Welcome, " + u.name + "!"); f.reset();
};
document.getElementById("register").onsubmit = e => {
  e.preventDefault(); const f = e.target, list = users();
  const name = val(f, "name"), email = val(f, "email").toLowerCase();
  if (list.some(x => match(x, name) || match(x, email))) return fail("exists");
  if (val(f, "pass") !== val(f, "confirm")) return fail("confirm");
  store([...list, { name, email, pass: hash(val(f, "pass")) }]); f.reset(); say("Account created. Please log in.");
};
document.getElementById("forgot").onsubmit = e => {
  e.preventDefault(); const f = e.target, list = users();
  const u = list.find(x => x.email === val(f, "email").toLowerCase());
  if (!u) return fail("email");
  u.pass = hash(val(f, "pass")); store(list); f.reset(); say("Password changed. Please log in.");
};
