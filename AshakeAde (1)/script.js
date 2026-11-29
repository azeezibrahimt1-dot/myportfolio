// Change prices and names here. "count" is how many images the folder has
// (image/men1.jpg, image/men2.jpg ... image/men4.jpg).
const catalog = [
  { title: "Men's Collection",    folder: "men",      count: 4, label: "Men's outfit",    price: 15000 },
  { title: "Women's Collection",  folder: "women",    count: 4, label: "Women's outfit",  price: 18000 },
  { title: "Africa Fashion",      folder: "africa",   count: 3, label: "African outfit",  price: 22000 },
  { title: "Children's Clothing", folder: "children", count: 5, label: "Kids' outfit",    price: 8000 },
  { title: "Fashion Bags",        folder: "bag",      count: 6, label: "Bag",             price: 12000 },
  { title: "Fashion Shoes",       folder: "shoe",     count: 4, label: "Shoes",           price: 16000 }
];
const WHATSAPP = "2348163700890";

const products = {};
catalog.forEach(c => {
  c.items = [];
  for (let n = 1; n <= c.count; n++) {
    const p = { id: c.folder + n, name: c.label + " " + n, price: c.price, img: "image/" + c.folder + n + ".jpg" };
    products[p.id] = p;
    c.items.push(p);
  }
});

const cart = {};
const fmt = n => "₦" + n.toLocaleString("en-NG");
const $ = id => document.getElementById(id);

$("gallery").innerHTML = catalog.map(c => `
  <section class="cat" id="${c.folder}">
    <h3>${c.title}</h3>
    <div class="items">${c.items.map(p => `
      <figure class="item">
        <img src="${p.img}" alt="${p.name}" loading="lazy">
        <figcaption><span>${p.name}</span><span class="price">${fmt(p.price)}</span></figcaption>
        <button class="add" data-id="${p.id}">Shop now</button>
      </figure>`).join("")}
    </div>
  </section>`).join("");

function render() {
  const ids = Object.keys(cart);
  let n = 0, t = 0;
  $("items").innerHTML = ids.length
    ? ids.map(id => {
        const p = products[id], q = cart[id];
        n += q; t += q * p.price;
        return `<div class="line"><span>${p.name}<br><small>${fmt(p.price)} each</small></span><span><button data-d="${id}" aria-label="Remove one">−</button> ${q} <button data-u="${id}" aria-label="Add one">+</button></span></div>`;
      }).join("")
    : "<p>Your cart is empty. Tap Shop now on any item.</p>";
  $("count").textContent = n;
  $("total").textContent = fmt(t);
}

document.addEventListener("click", e => {
  const t = e.target;
  if (t.dataset.id) { cart[t.dataset.id] = (cart[t.dataset.id] || 0) + 1; $("drawer").classList.add("open"); $("msg").textContent = ""; render(); }
  if (t.dataset.u) { cart[t.dataset.u]++; render(); }
  if (t.dataset.d) { if (--cart[t.dataset.d] <= 0) delete cart[t.dataset.d]; render(); }
});

$("openCart").onclick = () => $("drawer").classList.add("open");
$("closeCart").onclick = () => $("drawer").classList.remove("open");

$("checkout").onclick = () => {
  const ids = Object.keys(cart);
  if (!ids.length) { $("msg").textContent = "Add at least one item first."; return; }
  let total = 0;
  const lines = ids.map(id => { total += cart[id] * products[id].price; return `- ${products[id].name} x${cart[id]}`; });
  const text = "Hello Ashakeade, I would like to order:\n" + lines.join("\n") + "\nTotal: " + fmt(total);
  window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(text), "_blank");
  $("msg").textContent = "Opening WhatsApp to send your order.";
};

render();
