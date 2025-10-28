/*const menuContainer = document.getElementById("menu");
const resetBtn = document.getElementById("resetBtn");
let currentMenu = null;
let menuStack = [];

async function loadMenu() {
  const res = await fetch("menu.json");
  const data = await res.json();
  currentMenu = data.menu;
  renderMenu(currentMenu);
}

function renderMenu(items) {
  menuContainer.innerHTML = "";
  if (menuStack.length > 0) {
    const backBtn = document.createElement("button");
    backBtn.textContent = "← Volver";
    backBtn.className = "back-btn";
    backBtn.onclick = goBack;
    menuContainer.appendChild(backBtn);
  }
  items.forEach(item => {
    const btn = document.createElement("button");
    btn.className = "menu-btn";
    btn.textContent = item.title;
    btn.onclick = () => handleItemClick(item);
    menuContainer.appendChild(btn);
  });
}

function handleItemClick(item) {
  if (item.submenus) {
    menuStack.push(currentMenu);
    currentMenu = item.submenus;
    renderMenu(currentMenu);
  } else if (item.link) {
    window.location.hash = item.link;
  }
}

function goBack() {
  currentMenu = menuStack.pop();
  renderMenu(currentMenu);
}

resetBtn.onclick = loadMenu;

loadMenu();
*/