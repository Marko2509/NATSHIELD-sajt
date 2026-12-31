(() => {
  // Meni na malim ekranima
  const button = document.querySelector('.menu-button');
  const setMenu = (open) => button.setAttribute('aria-expanded', String(open));
  button.addEventListener('click', () => setMenu(button.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      button.focus();
    }
  });

  // Slika omotača: izbor faktora iz liste ističe strukturu na crtežu
  const figure = document.querySelector('[data-envelope]');
  if (!figure) return;
  const items = [...figure.querySelectorAll('.factors li')];
  const svg = figure.querySelector('svg');
  let selected = null;

  const show = (id) => {
    svg.classList.toggle('has-on', id !== null);
    figure.querySelectorAll('[data-f]').forEach((el) => el.classList.toggle('on', el.dataset.f === id));
  };
  const select = (id) => {
    selected = selected === id ? null : id;
    items.forEach((li) => li.querySelector('button').setAttribute('aria-pressed', String(li.dataset.f === selected)));
    show(selected);
  };

  items.forEach((li) => {
    const heading = li.querySelector('h3');
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-pressed', 'false');
    b.append(...heading.childNodes);
    heading.append(b);
    b.addEventListener('click', () => select(li.dataset.f));
    li.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && show(li.dataset.f));
    li.addEventListener('pointerleave', () => show(selected));
  });
  svg.querySelectorAll('.f').forEach((g) => {
    g.style.cursor = 'pointer';
    g.addEventListener('click', () => select(g.dataset.f));
  });
})();
