let fullMenu = [];
let currentMenu = [];
let menuStack = [];

async function initMenu() {
  try {
    const res = await fetch("menu.json");
    const data = await res.json();
    fullMenu = data.menu;
    currentMenu = fullMenu;

    const container = document.getElementById("menu");
    renderMenu(currentMenu, container);
  } catch (err) {
    console.error("Error al cargar menu.json:", err);
  }
}

function renderMenu(items, container) {
  container.innerHTML = "";

  items.forEach(item => {
    const btn = document.createElement("button");
    btn.className = "menu-btn";
    btn.textContent = item.title;

    btn.addEventListener("click", () => {
      if (item.submenus && item.submenus.length > 0) {
        menuStack.push(currentMenu);
        currentMenu = item.submenus;
        renderMenu(currentMenu, container);
        addBackButton(container, menuStack[menuStack.length - 1] || fullMenu);
      } else if (item.link) {
        document.getElementById("contenido").textContent = `Has seleccionado: ${item.title}`;
      }
    });

    container.appendChild(btn);
  });
}

function addBackButton(container, parentMenu) {
  const backBtn = document.createElement("button");
  backBtn.textContent = "← Volver";
  backBtn.className = "back-btn";
  backBtn.addEventListener("click", () => {
    currentMenu = parentMenu;
    menuStack.pop();
    renderMenu(currentMenu, container);
  });
  container.prepend(backBtn);
}

initMenu();
