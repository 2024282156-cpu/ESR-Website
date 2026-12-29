const read = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const cart = read("esrCart"), likes = read("esrLikes");
const $ = id => document.getElementById(id);
const BIKES = { nvx155: "Yamaha NVX 155", rxz: "Yamaha RXZ", y15: "Yamaha Y15" };

function add(id, n) { cart[id] = Math.min(99, (cart[id] || 0) + n); save("esrCart", cart); }

// Shop page
if ($("shop")) {
  $("shop").innerHTML = PRODUCTS.map(p => `<article class="product" data-id="${p.id}">
    <img src="${p.img}" alt="${p.name}" onerror="this.alt='Photo missing: ${p.img}'">
    <h2>${p.name}</h2><p class="fit">Fits ${BIKES[p.bike]}</p><p>${p.text}</p><p class="price">RM ${p.price.toFixed(2)}</p>
    <label>Quantity <input type="number" min="1" max="99" value="1"></label>
    <div class="actions"><button data-do="add">Add to cart</button><button data-do="buy">Buy now</button>
    <button data-do="like" aria-label="Like" aria-pressed="${!!likes[p.id]}">&#9829;</button></div></article>`).join("");

  const filter = () => {
    const q = $("find").value.trim().toLowerCase(), bike = $("bike").value, part = $("part").value;
    let shown = 0;
    PRODUCTS.forEach(p => {
      const ok = (!bike || p.bike === bike) && (!part || p.part === part) && `${p.name} ${p.text} ${p.part} ${BIKES[p.bike]}`.toLowerCase().includes(q);
      document.querySelector(`[data-id="${p.id}"]`).hidden = !ok;
      if (ok) shown++;
    });
    $("count").textContent = shown ? shown + " item(s)" : "No items match. Try another search.";
  };
  $("find").value = new URLSearchParams(location.search).get("q") || "";
  const fromHash = () => { const h = location.hash.slice(1); if (["engine","camshaft","transmission","electrical"].includes(h)) $("part").value = h; filter(); };
  ["find", "bike", "part"].forEach(i => $(i).addEventListener("input", filter));
  addEventListener("hashchange", fromHash);
  fromHash();

  $("shop").onclick = e => {
    const b = e.target.closest("button"); if (!b) return;
    const card = b.closest(".product"), id = card.dataset.id;
    if (b.dataset.do === "like") { likes[id] = !likes[id]; save("esrLikes", likes); b.setAttribute("aria-pressed", likes[id]); return; }
    add(id, Math.max(1, parseInt(card.querySelector("input").value) || 1));
    if (b.dataset.do === "buy") location.href = "cart.html";
    else $("count").textContent = "Added to cart.";
  };
}

// Cart page
if ($("basket")) {
  const draw = () => {
    const items = PRODUCTS.filter(p => cart[p.id]);
    const total = items.reduce((s, p) => s + p.price * cart[p.id], 0);
    $("basket").innerHTML = items.length ? `<table><tr><th>Item</th><th>Quantity</th><th>Price</th><th></th></tr>` +
      items.map(p => `<tr><td>${p.name}</td><td>${cart[p.id]}</td><td>RM ${(p.price * cart[p.id]).toFixed(2)}</td><td><button data-id="${p.id}">Remove</button></td></tr>`).join("") +
      `<tr><th colspan="2">Total</th><th colspan="2">RM ${total.toFixed(2)}</th></tr></table>` : "<p>Your cart is empty.</p>";
  };
  $("basket").onclick = e => { if (e.target.dataset.id) { delete cart[e.target.dataset.id]; save("esrCart", cart); draw(); } };
  draw();
}

// Liked items page
if ($("liked")) {
  const draw = () => {
    const items = PRODUCTS.filter(p => likes[p.id]);
    $("liked").innerHTML = items.length ? items.map(p => `<article class="product"><img src="${p.img}" alt="${p.name}"><h2>${p.name}</h2><p class="price">RM ${p.price.toFixed(2)}</p>
      <div class="actions"><button data-add="${p.id}">Add to cart</button><button data-unlike="${p.id}">Remove</button></div></article>`).join("") : "<p>You have not liked any item yet.</p>";
  };
  $("liked").onclick = e => {
    const { add: a, unlike } = e.target.dataset;
    if (a) { add(a, 1); e.target.textContent = "Added"; }
    if (unlike) { delete likes[unlike]; save("esrLikes", likes); draw(); }
  };
  draw();
}

// Checkout on the cart page
if ($("purchase")) {
  const has = () => PRODUCTS.some(p => cart[p.id]);
  $("purchase").onclick = () => {
    if (!has()) { location.href = "error.html?type=empty"; return; }
    $("checkout").hidden = false; $("checkout").scrollIntoView();
  };
  $("checkout").onsubmit = e => {
    e.preventDefault();
    if (!has()) { location.href = "error.html?type=empty"; return; }
    Object.keys(cart).forEach(k => delete cart[k]); save("esrCart", cart);
    $("checkout").hidden = true; $("purchase").hidden = true;
    $("basket").innerHTML = "<p>Thank you! Your demo order is complete. No money was taken and nothing will be sent.</p>";
  };
}
