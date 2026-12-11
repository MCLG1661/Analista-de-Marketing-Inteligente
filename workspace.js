document.addEventListener('DOMContentLoaded', () => {
  const links = [...document.querySelectorAll('.sidebar-nav a')];
  const sections = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  function activate() {
    const offset = window.innerWidth <= 768 ? 30 : 130;
    let current = sections[0];
    for (const section of sections) if (section.getBoundingClientRect().top <= offset) current = section;
    for (const link of links) {
      const active = current && link.hash === '#' + current.id;
      link.classList.toggle('active', Boolean(active));
      if (active) link.setAttribute('aria-current','location'); else link.removeAttribute('aria-current');
    }
  }
  window.addEventListener('scroll', activate, {passive:true});
  window.addEventListener('resize', activate);
  activate();
  const form = document.getElementById('feedback-form');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    const description = String(data.get('description')).trim();
    if (!description) { form.elements.description.setCustomValidity(isEnglish() ? 'Describe your feedback.' : 'Descreva seu relato.'); form.elements.description.reportValidity(); return; }
    const body = isEnglish() ? [
      'Product: MIA', 'Category: ' + translateCopy(data.get('category')),
      'Area: ' + translateCopy(data.get('area')), 'Device: ' + data.get('device'),
      'Description: ' + description, 'Contact: ' + (data.get('email') || 'Not provided')
    ].join('\n') : ['Produto: MIA', 'Categoria: '+data.get('category'), 'Área: '+data.get('area'), 'Dispositivo: '+data.get('device'), 'Descrição: '+description, 'Contato: '+(data.get('email') || 'Não informado')].join('\n');
    window.location.href = 'mailto:contato@primeperformancedigital.com.br?subject='+encodeURIComponent('[MIA] Feedback')+'&body='+encodeURIComponent(body);
  });
  form.elements.description.addEventListener('input', () => form.elements.description.setCustomValidity(''));
});
