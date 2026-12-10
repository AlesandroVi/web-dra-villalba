// ---------- Menú hamburguesa (celular) ----------
const toggle = document.querySelector('.nav-toggle');
const menu = document.querySelector('#menu');

function setMenu(open) {
  menu.classList.toggle('open', open);
  // aria-expanded le avisa a los lectores de pantalla si el menú está abierto
  toggle.setAttribute('aria-expanded', open);
  toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
}

if (toggle && menu) {
  toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));

  // Al tocar un link, cerramos el menú para que se vea la sección
  menu.addEventListener('click', (e) => {
    if (e.target.closest('a')) setMenu(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setMenu(false);
  });
}

// ---------- Formulario de contacto → WhatsApp ----------
// El sitio es estático: no tiene servidor que pueda mandar un WhatsApp por su cuenta.
// Lo que hacemos es armar el mensaje con lo que la persona completó y abrirle
// WhatsApp con ese texto ya escrito. La persona solo tiene que tocar "Enviar".
const form = document.querySelector('.form');

if (form) {
  const status = form.querySelector('.form-status');

  form.addEventListener('submit', (e) => {
    e.preventDefault(); // evita que el navegador recargue la página

    const datos = new FormData(form);
    const mensaje = [
      'Hola Dra. Villalba, le escribo desde la página web.',
      '',
      '*Nombre:* ' + datos.get('nombre').trim(),
      '*Tema:* ' + datos.get('tema'),
      '',
      datos.get('mensaje').trim(),
    ].join('\n');

    // encodeURIComponent convierte espacios, tildes y saltos de línea
    // a un formato que se puede poner dentro de una URL
    const url = 'https://wa.me/' + form.dataset.whatsapp + '?text=' + encodeURIComponent(mensaje);
    window.open(url, '_blank', 'noopener');

    status.className = 'form-status ok';
    status.textContent = 'Se abrió WhatsApp con tu consulta ya escrita: tocá "Enviar" ahí para que me llegue.';
  });
}
