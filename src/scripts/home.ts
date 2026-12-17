const $ = <T extends Element = HTMLElement>(s: string): T => {
  const el = document.querySelector<T>(s);
  if (!el) throw new Error(`Missing ${s}`);
  return el;
};
const all = <T extends Element = HTMLElement>(s: string): T[] => [...document.querySelectorAll<T>(s)];

const calm = matchMedia('(prefers-reduced-motion:reduce)').matches || !('IntersectionObserver' in window);
const secs = all('section');
const hd = $('header');
const dots = $('.dots');
const tick = $('#tick');
const menu = $<HTMLDialogElement>('#menu');
const form = $<HTMLDialogElement>('#form');
const msg = $<HTMLFormElement>('#msg');
const done = $('#done');
const err = $('#err');
const send = $<HTMLButtonElement>('#send');
const toast = $('#toast');

// Rolling headline: step through the ticker words, ending on the last.
const last = tick.children.length - 1;
const show = (i: number) => {
  tick.style.transform = `translateY(-${(i * 100) / (last + 1)}%)`;
};
if (calm) show(last);
else {
  for (const h of all('[data-roll]')) {
    const words = (h.textContent ?? '').trim().split(/\s+/);
    h.textContent = '';
    words.forEach((t, i) => {
      const w = document.createElement('span');
      const n = document.createElement('span');
      w.className = 'w';
      w.style.setProperty('--i', String(i));
      n.textContent = t;
      w.append(n);
      h.append(w, ' ');
    });
  }
  secs.forEach((s) => s.classList.add('roll'));
  const arrive = new IntersectionObserver(
    (es) => {
      for (const e of es)
        if (e.isIntersecting) {
          e.target.classList.add('go');
          arrive.unobserve(e.target);
        }
    },
    { rootMargin: '0px 0px -25% 0px' },
  );
  requestAnimationFrame(() => secs.forEach((s) => arrive.observe(s)));
  let i = 0;
  const t = setInterval(() => {
    show(++i);
    if (i >= last) clearInterval(t);
  }, 1100);
}

// Header and section dots switch tone with the section underneath.
if ('IntersectionObserver' in window) {
  const tone = new IntersectionObserver(
    (es) => {
      for (const e of es) if (e.isIntersecting) hd.classList.toggle('lt', e.target.classList.contains('light'));
    },
    { rootMargin: '-41px 0px -94% 0px' },
  );
  const here = new IntersectionObserver(
    (es) => {
      for (const e of es)
        if (e.isIntersecting) {
          dots.classList.toggle('lt', e.target.classList.contains('light'));
          for (const a of dots.querySelectorAll('a')) {
            if (a.hash === `#${e.target.id}`) a.setAttribute('aria-current', 'true');
            else a.removeAttribute('aria-current');
          }
        }
    },
    { rootMargin: '-50% 0px -49% 0px' },
  );
  secs.forEach((s) => {
    tone.observe(s);
    here.observe(s);
  });
}

let tt: ReturnType<typeof setTimeout> | undefined;
const say = (m: string) => {
  toast.textContent = m;
  toast.classList.add('on');
  clearTimeout(tt);
  tt = setTimeout(() => toast.classList.remove('on'), 2600);
};

// Practice panels: on wide screens the first tap opens a panel, the second follows the link.
const pans = all<HTMLAnchorElement>('.pan a');
const pick = (p: HTMLAnchorElement) => pans.forEach((q) => q.classList.toggle('on', q === p));
const wide = matchMedia('(min-width:801px)');
for (const p of pans) {
  p.addEventListener('mouseenter', () => pick(p));
  p.addEventListener('focus', () => pick(p));
  p.addEventListener('click', (e) => {
    if (wide.matches && !p.classList.contains('on')) {
      e.preventDefault();
      pick(p);
    }
  });
}

for (const a of all('[data-soon]'))
  a.addEventListener('click', (e) => {
    e.preventDefault();
    say(a.dataset.soon ?? '');
  });

$('#open').addEventListener('click', () => menu.showModal());
$('#close').addEventListener('click', () => menu.close());
menu.addEventListener('click', (e) => {
  const a = (e.target as Element).closest('a');
  if (!a?.hash) return;
  e.preventDefault();
  menu.close();
  document.querySelector(a.hash)?.scrollIntoView();
});

$('#openform').addEventListener('click', () => {
  msg.hidden = false;
  done.hidden = true;
  err.hidden = true;
  form.showModal();
});
for (const b of all('[data-close]')) b.addEventListener('click', () => form.close());
form.addEventListener('click', (e) => {
  if (e.target === form) form.close();
});

// Netlify Forms accepts a urlencoded POST to any page path.
msg.addEventListener('submit', async (e) => {
  e.preventDefault();
  const body = new URLSearchParams();
  new FormData(msg).forEach((v, k) => {
    if (typeof v === 'string') body.append(k, v);
  });
  send.disabled = true;
  send.textContent = 'Sending…';
  err.hidden = true;
  try {
    const r = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString(),
    });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    msg.reset();
    msg.hidden = true;
    done.hidden = false;
  } catch {
    err.hidden = false;
  } finally {
    send.disabled = false;
    send.textContent = 'Send message';
  }
});
