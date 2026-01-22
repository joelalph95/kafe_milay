document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelector('.slides');
    const images = slides.querySelectorAll('img');
    const prev = document.querySelector('.prev');
    const next = document.querySelector('.next');
    const dotsContainer = document.querySelector('.dots');
  
    let current = 0;
  
    // Création des points
    images.forEach((_, i) => {
      const dot = document.createElement('span');
      dot.classList.add('dot');
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goToSlide(i));
      dotsContainer.appendChild(dot);
    });
  
    const dots = document.querySelectorAll('.dot');
  
    function showSlide(n) {
      current = (n + images.length) % images.length;
      slides.style.transform = `translateX(${-current * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === current));
    }
  
    function goToSlide(n) { showSlide(n); }
    prev.addEventListener('click', () => showSlide(current - 1));
    next.addEventListener('click', () => showSlide(current + 1));
  
    // Auto-play
    setInterval(() => next.click(), 5000);
  
    // CSS manquant pour le carrousel (à ajouter dans style.css)
    const style = document.createElement('style');
    style.textContent = `
      .carousel { position:relative; overflow:hidden; border-radius:15px; box-shadow:0 10px 20px rgba(0,0,0,0.1); margin:3rem 0; }
      .slides { display:flex; width:100%; height:400px; transition:transform 0.6s ease; }
      .slides img { width:100%; height:100%; object-fit:cover; flex-shrink:0; }
      .prev, .next { position:absolute; top:50%; transform:translateY(-50%); background:rgba(0,0,0,0.5); color:white; border:none; padding:15px; cursor:pointer; font-size:2rem; }
      .prev { left:10px; } .next { right:10px; }
      .dots { text-align:center; margin-top:15px; }
      .dot { display:inline-block; width:12px; height:12px; background:#ccc; border-radius:50%; margin:0 5px; cursor:pointer; }
      .dot.active { background:#6d4c41; }
    `;
    document.head.appendChild(style);
  });