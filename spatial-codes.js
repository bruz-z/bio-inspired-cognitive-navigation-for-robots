// Idealized, unitless tuning curves for the website. No experimental data.
(() => {
  const demo = document.getElementById('tuning');
  const [x, y, angle] = demo.querySelectorAll('input');
  const [place, grid, direction] = demo.querySelectorAll('.response');
  const boards = demo.querySelectorAll('.field');
  const bearing = demo.querySelector('.bearing');
  const gaussian = (r, sigma) => Math.exp(-0.5 * (r / sigma) ** 2);
  const percent = value => Math.round(100 * value) + '%';

  // In the square arena, x increases to the right and y increases downwards.
  function gridResponse(x, y) {
    let nearest = Infinity;
    for (let row = -2; row <= 2; row++) {
      const offset = 32 + 18 * (Math.abs(row) % 2);
      const cx = offset + 36 * Math.round((x - offset) / 36);
      const cy = 50 + row * 18 * Math.sqrt(3);
      nearest = Math.min(nearest, Math.hypot(x - cx, y - cy));
    }
    return gaussian(nearest, 5.4);
  }

  function show() {
    const a = x.valueAsNumber, b = y.valueAsNumber, theta = angle.valueAsNumber;
    demo.style.setProperty('--pos-x', a + '%');
    demo.style.setProperty('--pos-y', b + '%');
    bearing.style.transform = 'rotate(' + theta + 'deg)';
    place.textContent = percent(gaussian(Math.hypot(a - 32, b - 50), 11.5));
    grid.textContent = percent(gridResponse(a, b));
    direction.textContent = percent(Math.exp(3 * (Math.cos((theta - 45) * Math.PI / 180) - 1)));
    for (const control of [x, y, angle]) {
      control.parentElement.querySelector('output').textContent = control.value + (control === angle ? '°' : '');
    }
    demo.querySelector('.sr-readout').textContent =
      'Place cell ' + place.textContent + ', grid cell ' + grid.textContent + ', head direction cell ' + direction.textContent;
  }
  for (const control of [x, y, angle]) control.addEventListener('input', show);
  for (const board of boards) {
    function move(event) {
      const rect = board.getBoundingClientRect();
      x.value = Math.round(100 * (event.clientX - rect.left) / rect.width);
      y.value = Math.round(100 * (event.clientY - rect.top) / rect.height);
      show();
    }
    board.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button !== 0) return;
      board.setPointerCapture(event.pointerId);
      move(event);
    });
    board.addEventListener('pointermove', event => {
      if (board.hasPointerCapture(event.pointerId)) move(event);
    });
  }
  demo.querySelector('#shift').onclick = () => {
    x.value = x.valueAsNumber >= 50 ? 32 : 68;
    y.value = 50;
    show();
  };
  demo.querySelector('#rotate').onclick = () => {
    angle.value = (angle.valueAsNumber + 90) % 360;
    show();
  };
  demo.querySelector('#restore').onclick = () => {
    for (const control of [x, y, angle]) control.value = control.defaultValue;
    show();
  };
  show();
  demo.classList.add('interactive');
})();
