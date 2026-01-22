// Fonctions de validation pour le formulaire de réservation

// Validation de l'email
function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Validation du téléphone (format français)
function validatePhone(phone) {
  const phoneRegex = /^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/;
  // Version simplifiée pour 10 chiffres
  const simplePhoneRegex = /^0[1-9]\d{8}$/;
  return simplePhoneRegex.test(phone.replace(/\s/g, ''));
}

// Validation du nom/prénom
function validateName(name) {
  return name.length >= 2 && /^[a-zA-ZÀ-ÿ\s'-]+$/.test(name);
}

// Validation de la date (doit être aujourd'hui ou dans le futur)
function validateDate(date) {
  const selectedDate = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return selectedDate >= today;
}

// Validation du formulaire complet
function validateForm() {
  let isValid = true;
  
  // Récupération des valeurs
  const nom = document.getElementById('nom').value.trim();
  const prenom = document.getElementById('prenom').value.trim();
  const email = document.getElementById('email').value.trim();
  const telephone = document.getElementById('telephone').value.trim();
  const date = document.getElementById('date').value;
  const heure = document.getElementById('heure').value;
  const personnes = document.getElementById('personnes').value;
  const captchaInput = document.getElementById('captchaInput').value.trim();
  const captchaText = document.getElementById('captchaText').textContent;
  
  // Validation du nom
  if (!validateName(nom)) {
    document.getElementById('nomError').style.display = 'block';
    document.getElementById('nom').classList.add('is-invalid');
    isValid = false;
  } else {
    document.getElementById('nomError').style.display = 'none';
    document.getElementById('nom').classList.remove('is-invalid');
    document.getElementById('nom').classList.add('is-valid');
  }
  
  // Validation du prénom
  if (!validateName(prenom)) {
    document.getElementById('prenomError').style.display = 'block';
    document.getElementById('prenom').classList.add('is-invalid');
    isValid = false;
  } else {
    document.getElementById('prenomError').style.display = 'none';
    document.getElementById('prenom').classList.remove('is-invalid');
    document.getElementById('prenom').classList.add('is-valid');
  }
  
  // Validation de l'email
  if (!validateEmail(email)) {
    document.getElementById('emailError').style.display = 'block';
    document.getElementById('emailSuccess').style.display = 'none';
    document.getElementById('email').classList.add('is-invalid');
    isValid = false;
  } else {
    document.getElementById('emailError').style.display = 'none';
    document.getElementById('emailSuccess').style.display = 'block';
    document.getElementById('email').classList.remove('is-invalid');
    document.getElementById('email').classList.add('is-valid');
  }
  
  // Validation du téléphone
  if (!validatePhone(telephone)) {
    document.getElementById('telephoneError').style.display = 'block';
    document.getElementById('telephone').classList.add('is-invalid');
    isValid = false;
  } else {
    document.getElementById('telephoneError').style.display = 'none';
    document.getElementById('telephone').classList.remove('is-invalid');
    document.getElementById('telephone').classList.add('is-valid');
  }
  
  // Validation de la date
  if (!validateDate(date)) {
    document.getElementById('dateError').style.display = 'block';
    document.getElementById('date').classList.add('is-invalid');
    isValid = false;
  } else {
    document.getElementById('dateError').style.display = 'none';
    document.getElementById('date').classList.remove('is-invalid');
    document.getElementById('date').classList.add('is-valid');
  }
  
  // Validation de l'heure
  if (!heure) {
    document.getElementById('heureError').style.display = 'block';
    document.getElementById('heure').classList.add('is-invalid');
    isValid = false;
  } else {
    document.getElementById('heureError').style.display = 'none';
    document.getElementById('heure').classList.remove('is-invalid');
    document.getElementById('heure').classList.add('is-valid');
  }
  
  // Validation du nombre de personnes
  if (!personnes) {
    document.getElementById('personnesError').style.display = 'block';
    document.getElementById('personnes').classList.add('is-invalid');
    isValid = false;
  } else {
    document.getElementById('personnesError').style.display = 'none';
    document.getElementById('personnes').classList.remove('is-invalid');
    document.getElementById('personnes').classList.add('is-valid');
  }
  
  // Validation du CAPTCHA
  if (captchaInput.toUpperCase() !== captchaText) {
    document.getElementById('captchaError').style.display = 'block';
    document.getElementById('captchaInput').classList.add('is-invalid');
    isValid = false;
  } else {
    document.getElementById('captchaError').style.display = 'none';
    document.getElementById('captchaInput').classList.remove('is-invalid');
    document.getElementById('captchaInput').classList.add('is-valid');
  }
  
  return isValid;
}

// Affichage de la confirmation de réservation
function showConfirmation(nom, prenom, email, date, heure, personnes) {
  const confirmationMessage = document.getElementById('confirmationMessage');
  const confirmationDetails = document.getElementById('confirmationDetails');
  
  const details = `
    <p>Merci <strong>${prenom} ${nom}</strong> !</p>
    <p>Votre réservation pour <strong>${personnes} personne(s)</strong> le <strong>${date}</strong> à <strong>${heure}</strong> a été confirmée.</p>
    <p>Un email de confirmation a été envoyé à <strong>${email}</strong>.</p>
    <p class="mt-3"><em>Nous avons hâte de vous accueillir au Café Milay !</em></p>
  `;
  
  confirmationDetails.innerHTML = details;
  confirmationMessage.style.display = 'block';
  
  // Faire défiler jusqu'au message de confirmation
  confirmationMessage.scrollIntoView({ behavior: 'smooth' });
}

// Initialisation des événements du formulaire
function initFormValidation() {
  const form = document.getElementById('reservationForm');
  
  if (form) {
    form.addEventListener('submit', function(event) {
      event.preventDefault();
      
      if (validateForm()) {
        // Récupération des valeurs
        const nom = document.getElementById('nom').value.trim();
        const prenom = document.getElementById('prenom').value.trim();
        const email = document.getElementById('email').value.trim();
        const date = document.getElementById('date').value;
        const heure = document.getElementById('heure').value;
        const personnes = document.getElementById('personnes').value;
        
        // Affichage de la confirmation
        showConfirmation(nom, prenom, email, date, heure, personnes);
        
        // Réinitialisation du formulaire après 5 secondes
        setTimeout(() => {
          form.reset();
          // Réinitialiser les classes de validation
          const formControls = form.querySelectorAll('.form-control, .form-select');
          formControls.forEach(control => {
            control.classList.remove('is-valid', 'is-invalid');
          });
          
          // Cacher le message de confirmation
          document.getElementById('confirmationMessage').style.display = 'none';
          
          // Régénérer un nouveau CAPTCHA
          if (typeof generateCaptcha === 'function') {
            generateCaptcha();
          }
        }, 10000);
      }
    });
    
    // Validation en temps réel pour certains champs
    const realTimeValidationFields = ['nom', 'prenom', 'telephone'];
    
    realTimeValidationFields.forEach(fieldId => {
      const field = document.getElementById(fieldId);
      if (field) {
        field.addEventListener('blur', function() {
          let isValid = false;
          
          switch(fieldId) {
            case 'nom':
            case 'prenom':
              isValid = validateName(this.value);
              break;
            case 'telephone':
              isValid = validatePhone(this.value);
              break;
          }
          
          const errorElement = document.getElementById(`${fieldId}Error`);
          
          if (isValid) {
            errorElement.style.display = 'none';
            this.classList.remove('is-invalid');
            this.classList.add('is-valid');
          } else {
            errorElement.style.display = 'block';
            this.classList.add('is-invalid');
            this.classList.remove('is-valid');
          }
        });
      }
    });
  }
}

// Initialiser quand le DOM est chargé
document.addEventListener('DOMContentLoaded', initFormValidation);