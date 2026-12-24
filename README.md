# FactuStockFront

Frontend web estático de **FactuStock**, una plataforma integral de control de inventario, facturación POS y analítica de ventas con diseño monocromático y soporte nativo para modo claro y oscuro.

![Vista previa de FactuStockFront](https://github.com/user-attachments/assets/47dee676-adc7-490e-a766-787c0ea0ff23)

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/es/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/es/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/es/docs/Web/JavaScript)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.3-7952B3?style=flat-square&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![Bootstrap Icons](https://img.shields.io/badge/Bootstrap%20Icons-1.11.3-712CF9?style=flat-square)](https://icons.getbootstrap.com/)

---

## ¿Qué hace?

FactuStockFront separa la página de presentación pública, la autenticación y el panel operativo:

- **Landing page (`index.html`)**: Página principal con hero visual adaptable a tema claro/oscuro, vista previa del dashboard, secciones de funciones, precios, recursos y llamadas a la acción enlazadas a inicio de sesión y registro.
- **Inicio de sesión y registro (`login.html`, `register.html`)**: Diseño dividido en PC (`55% / 45%`) con panel derecho animado mediante Canvas halftone monocromático, botones de acceso rápido (Google, GitHub, Microsoft), toggle para mostrar/ocultar contraseña y validación del lado cliente con redirección al panel.
- **Panel de control (`dashboard.html`)**: Sidebar colapsable (y drawer en móvil) con submenús para Clientes, Inventario, Punto de venta, Facturas, Contabilidad, Impuestos y Soporte; selector de sucursal, notificaciones, menú de acciones rápidas ("Nuevo"), buscador global en vivo para tablas y sistema de toasts.
- **Gráfico interactivo**: Gráfico de barras monocromático con tooltip dinámico y cambio de período (Mensual, Trimestral y Anual) implementado en JavaScript puro (`js/dashboard.js`).
- **Tema claro / oscuro persistente**: Sincronizado entre todas las páginas mediante `localStorage` (`factustock-theme`) con hidratación temprana en `<head>` para evitar destellos al cargar.

## Requisitos y stack

| Capa | Herramienta | Uso práctico |
| :--- | :--- | :--- |
| Estructura | HTML5 | Páginas estáticas (`index.html`, `login.html`, `register.html`, `dashboard.html`) |
| Estilos | CSS3 + Bootstrap 5.3.3 | Sistema de diseño monocromático propio (`styles.css`, `auth.css`, `dashboard.css`) y grid responsivo |
| Iconografía | Bootstrap Icons 1.11.3 | Iconos de navegación, acciones, formularios y notificaciones |
| Tipografía | Google Fonts (`Inter`) | Fuente principal de toda la interfaz |
| Interactividad | JavaScript Vanilla (ES6+) | Cambio de tema, validación de formularios, Canvas halftone, sidebar, búsqueda, toasts y gráfico interactivo |
| Dependencias externas | CDN | Bootstrap, Bootstrap Icons y Google Fonts (no requiere compilación ni `node_modules`) |

## Instalación local

No requiere instalación de paquetes ni paso de build:

```bash
git clone https://github.com/CristianXDev/FactuStockFront.git
cd FactuStockFront
```

Puedes abrir `index.html` directamente en el navegador o levantar un servidor local ligero:

```bash
# Con Python 3
python3 -m http.server 8000
```

O con Node.js:

```bash
npx serve .
```

Luego visita `http://localhost:8000` en tu navegador.

## Páginas principales

| Archivo | Descripción |
| :--- | :--- |
| `index.html` | Landing page pública de FactuStock con enlaces a `login.html` y `register.html` |
| `login.html` | Inicio de sesión con formulario validado, OAuth simulado y fondo halftone animado |
| `register.html` | Registro de nueva cuenta con confirmación de contraseña y enlace a `login.html` |
| `dashboard.html` | Panel de administración con sidebar, gráfico de barras interactivo, tablas filtrables y menús rápidos |

## Estructura destacada

```text
FactuStockFront/
├── assets/
│   └── img/            # Fondos del hero y capturas del dashboard (claro y oscuro)
├── css/
│   ├── styles.css      # Variables globales, tipografía, tema claro/oscuro y landing
│   ├── auth.css        # Layout dividido 55/45 y estilos de login y register
│   └── dashboard.css   # Shell del dashboard, sidebar, tablas, gráfico y dropdowns
├── js/
│   ├── main.js         # Interacciones y tema de la landing page
│   ├── auth.js         # Validación de formularios, OAuth simulado y animación Canvas
│   └── dashboard.js    # Sidebar, toasts, gráfico interactivo, sucursales y búsqueda
├── index.html          # Página principal
├── login.html          # Inicio de sesión
├── register.html       # Creación de cuenta
└── dashboard.html      # Panel de control
```

## Licencia

Este proyecto aún no incluye un archivo `LICENSE` en el repositorio. Puedes añadir la licencia de tu preferencia (por ejemplo, MIT) en la raíz del proyecto.
