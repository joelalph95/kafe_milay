// Système CAPTCHA personnalisé

// Générer une chaîne CAPTCHA aléatoire
function generateCaptcha() {
  const chars = '1234567890';
  let captcha = '';
  
  for (let i = 0; i < 6; i++) {
    const randomIndex = Math.floor(Math.random() * chars.length);
    captcha += chars[randomIndex];
  }
  
  const captchaElement = document.getElementById('captchaText');
  if (captchaElement) {
    captchaElement.textContent = captcha;
    
    // Ajouter une légère distorsion visuelle pour le rendre moins lisible par les robots
    applyVisualDistortion(captchaElement);
  }
  
  return captcha;
}

// Appliquer une distorsion visuelle au texte CAPTCHA
function applyVisualDistortion(element) {
  // Réinitialiser les styles
  element.style.cssText = '';
  
  // Appliquer des transformations CSS aléatoires
  const rotations = ['-2deg', '-1deg', '0deg', '1deg', '2deg'];
  const rotation = rotations[Math.floor(Math.random() * rotations.length)];
  
  const letterSpacing = Math.random() * 3 + 5 + 'px';
  
  // Créer un effet de vague sur le texte
  let html = '';
  const text = element.textContent;
  
  for (let i = 0; i < text.length; i++) {
    const randomY = Math.floor(Math.random() * 5);
    const colorVariation = Math.floor(Math.random() * 30);
    const color = `rgb(${100 + colorVariation}, ${100 + colorVariation}, ${100 + colorVariation})`;
    
    html += `<span style="
      display: inline-block;
      transform: translateY(${randomY}px) rotate(${rotation});
      color: ${color};
    ">${text[i]}</span>`;
  }
  
  element.innerHTML = html;
  element.style.letterSpacing = letterSpacing;
  element.style.fontWeight = 'bold';
  element.style.fontSize = (Math.random() * 5 + 22) + 'px';
}

// Vérifier la réponse CAPTCHA
function validateCaptcha(input) {
  const captchaText = document.getElementById('captchaText').textContent;
  return input.toUpperCase() === captchaText;
}

// Initialiser le système CAPTCHA
function initCaptcha() {
  // Générer le premier CAPTCHA
  generateCaptcha();
  
  // Ajouter l'événement pour rafraîchir le CAPTCHA
  const refreshButton = document.getElementById('refreshCaptcha');
  if (refreshButton) {
    refreshButton.addEventListener('click', function(e) {
      e.preventDefault();
      generateCaptcha();
      // Réinitialiser le champ de saisie
      const captchaInput = document.getElementById('captchaInput');
      if (captchaInput) {
        captchaInput.value = '';
        captchaInput.classList.remove('is-valid', 'is-invalid');
      }
    });
  }
}

// Exporter les fonctions pour utilisation globale
window.generateCaptcha = generateCaptcha;
window.validateCaptcha = validateCaptcha;
window.initCaptcha = initCaptcha;