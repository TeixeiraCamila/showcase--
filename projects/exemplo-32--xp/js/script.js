
const desktop = document.querySelector('.desktop');
const windows = document.querySelectorAll('.app-window');
const taskbar = document.querySelector('#taskbar-windows');
const startButton = document.querySelector('#start-button');
const startMenu = document.querySelector('#start-menu');

let highestZIndex = 20;

// Abrir janela
function openWindow(id) {
  const windowElement = document.getElementById(id);

  if (!windowElement) return;

  windowElement.classList.add('is-open');
  windowElement.style.zIndex = ++highestZIndex;

  startMenu.classList.remove('active');

  updateTaskbar();
  focusWindow(windowElement);
}

// Focar janela
function focusWindow(windowElement) {
  windows.forEach((item) => {
    item.classList.remove('is-focused');
  });

  windowElement.classList.add('is-focused');
  windowElement.style.zIndex = ++highestZIndex;

  updateTaskbar();
}

// Fechar janela
function closeWindow(windowElement) {
  windowElement.classList.remove('is-open', 'is-maximized');
  windowElement.style.display = 'none';

  updateTaskbar();
}

// Minimizar janela
function minimizeWindow(windowElement) {
  windowElement.style.display = 'none';
  updateTaskbar();
}

// Maximizar e restaurar
function maximizeWindow(windowElement) {
  const isMaximized = windowElement.classList.contains('is-maximized');

  if (isMaximized) {
    windowElement.classList.remove('is-maximized');

    const previous = windowElement.dataset.previous;

    if (previous) {
      const position = JSON.parse(previous);

      Object.assign(windowElement.style, position);
    }
  } else {
    const position = {
      left: windowElement.style.left,
      top: windowElement.style.top,
      width: windowElement.style.width,
      height: windowElement.style.height
    };

    windowElement.dataset.previous = JSON.stringify(position);

    windowElement.classList.add('is-maximized');
    windowElement.style.display = 'block';
  }

  focusWindow(windowElement);
}

// Configurar janelas
windows.forEach((windowElement, index) => {
  windowElement.style.left = `${140 + index * 30}px`;
  windowElement.style.top = `${70 + index * 25}px`;

  // Botões de controle
  windowElement.querySelectorAll('[data-action]').forEach((button) => {
    button.addEventListener('click', (event) => {
      event.stopPropagation();

      const action = button.dataset.action;

      if (action === 'close') {
        closeWindow(windowElement);
      }

      if (action === 'minimize') {
        minimizeWindow(windowElement);
      }

      if (action === 'maximize') {
        maximizeWindow(windowElement);
      }
    });
  });

  // Focar janela ao clicar
  windowElement.addEventListener('mousedown', () => {
    focusWindow(windowElement);
  });
});

// Ícones da área de trabalho
document.querySelectorAll('.desktop-icon').forEach((icon) => {
  icon.addEventListener('dblclick', () => {
    openWindow(icon.dataset.window);
  });
});

// Menu iniciar
startButton.addEventListener('click', (event) => {
  event.stopPropagation();
  startMenu.classList.toggle('active');
});

// Abrir programas pelo menu iniciar
startMenu.querySelectorAll('[data-window]').forEach((button) => {
  button.addEventListener('click', () => {
    openWindow(button.dataset.window);
  });
});

// Fechar menu ao clicar fora
desktop.addEventListener('click', (event) => {
  if (
    !startMenu.contains(event.target) &&
    !startButton.contains(event.target)
  ) {
    startMenu.classList.remove('active');
  }
});

// Barra de tarefas
function updateTaskbar() {
  taskbar.innerHTML = '';

  windows.forEach((windowElement) => {
    if (!windowElement.classList.contains('is-open')) return;

    const title = windowElement.querySelector('.title-bar-text').textContent;

    const button = document.createElement('button');

    button.className = 'taskbar-item';
    button.textContent = title;

    const isVisible = windowElement.style.display !== 'none';

    if (
      isVisible &&
      windowElement.classList.contains('is-focused')
    ) {
      button.classList.add('active');
    }

    button.addEventListener('click', () => {
      if (
        windowElement.style.display !== 'none' &&
        windowElement.classList.contains('is-focused')
      ) {
        minimizeWindow(windowElement);
      } else {
        windowElement.style.display = 'block';
        focusWindow(windowElement);
      }
    });

    taskbar.appendChild(button);
  });
}

// Arrastar janelas
windows.forEach((windowElement) => {
  const titleBar = windowElement.querySelector('.title-bar');

  let isDragging = false;
  let startX = 0;
  let startY = 0;
  let initialX = 0;
  let initialY = 0;

  titleBar.addEventListener('pointerdown', (event) => {
    if (event.target.closest('.title-bar-controls')) return;
    if (windowElement.classList.contains('is-maximized')) return;

    isDragging = true;

    focusWindow(windowElement);

    startX = event.clientX;
    startY = event.clientY;

    initialX = windowElement.offsetLeft;
    initialY = windowElement.offsetTop;

    titleBar.setPointerCapture(event.pointerId);
  });

  titleBar.addEventListener('pointermove', (event) => {
    if (!isDragging) return;

    const deltaX = event.clientX - startX;
    const deltaY = event.clientY - startY;

    const maxX = desktop.clientWidth - windowElement.offsetWidth;
    const maxY = desktop.clientHeight - windowElement.offsetHeight - 35;

    const newX = Math.max(0, Math.min(initialX + deltaX, maxX));
    const newY = Math.max(0, Math.min(initialY + deltaY, maxY));

    windowElement.style.left = `${newX}px`;
    windowElement.style.top = `${newY}px`;
  });

  titleBar.addEventListener('pointerup', () => {
    isDragging = false;
  });

  titleBar.addEventListener('pointercancel', () => {
    isDragging = false;
  });
});

// Relógio
function updateClock() {
  const now = new Date();

  document.querySelector('#clock').textContent =
    now.toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit'
    });
}

updateClock();
setInterval(updateClock, 1000);

// Internet Explorer demonstrativo
const browserUrl = document.querySelector('#browser-url');
const browserFrame = document.querySelector('#browser-frame');

function navigateBrowser() {
  let url = browserUrl.value.trim();

  if (!url) return;

  if (!/^https?:\/\//i.test(url)) {
    url = `https://${url}`;
  }

  browserUrl.value = url;
  browserFrame.src = url;
}

document.querySelector('#browser-go').addEventListener('click', navigateBrowser);

browserUrl.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') navigateBrowser();
});

document.querySelector('#browser-reload').addEventListener('click', () => {
  browserFrame.contentWindow.location.reload();
});

document.querySelector('#browser-back').addEventListener('click', () => {
  browserFrame.contentWindow.history.back();
});

document.querySelector('#browser-forward').addEventListener('click', () => {
  browserFrame.contentWindow.history.forward();
});

// Desligar
document.querySelector('#shutdown').addEventListener('click', () => {
  desktop.innerHTML = `
    <div class="shutdown-screen">
      <h1>Windows XP</h1>
      <p>Agora você pode desligar o computador.</p>
    </div>
  `;
});
