//lier htlm et js
console.log("L'App JS est chargé");


const passwordField = document.getElementById('password');

// Indicateur de force du mot de passe
const strengthIndicator = document.getElementById('strengthIndicator');
const strengthText = document.getElementById('strengthText');

passwordField.addEventListener('input', function () {
    const password = passwordField.value;
    const strength = calculatePasswordStrength(password);

    strengthIndicator.style.width = strength + '%';

    // Mise à jour de la couleur et du texte
    if (strength === 0) {
        strengthIndicator.style.backgroundColor = '#e0e0e0';
        strengthText.textContent = 'Faible';
        strengthText.style.color = '#666';
    } else if (strength < 50) {
        strengthIndicator.style.backgroundColor = '#ef4444';
        strengthText.textContent = 'Faible';
        strengthText.style.color = '#ef4444';
    } else if (strength < 80) {
        strengthIndicator.style.backgroundColor = '#f59e0b';
        strengthText.textContent = 'Moyen';
        strengthText.style.color = '#f59e0b';
    } else {
        strengthIndicator.style.backgroundColor = '#10b981';
        strengthText.textContent = 'Fort';
        strengthText.style.color = '#10b981';
    }
});

const autoCompleteSuggestions = document.getElementById('autoCompleteSuggestions');

passwordField.addEventListener('focus', function () {
    autoCompleteSuggestions.classList.add('visible');
});

passwordField.addEventListener('blur', function () {
    setTimeout(() => {
        autoCompleteSuggestions.classList.remove('visible');
    }, 200); 
});

// Clic sur la suggestion pour remplir le mot de passe
autoCompleteSuggestions.querySelector('span').addEventListener('click', function () {
    passwordField.value = 'minijeumdp123#?!';
    passwordField.dispatchEvent(new Event('input')); // Met à jour la barre de force
    passwordField.focus();
});

// Barre de progression en fonction des critères
function calculatePasswordStrength(password) {
    let strength = 0;
    if (password.length >= 8) strength += 30;
    if (/[A-Z]/.test(password)) strength += 20;
    if (/[0-9]/.test(password)) strength += 20;
    if (/[^A-Za-z0-9]/.test(password)) strength += 30;
    return Math.min(strength, 100);
}

// Auto-compléter avec "minijeumdp..."
const autoFillPasswordBtn = document.getElementById('autoFillPassword');

autoFillPasswordBtn.addEventListener('click', function () {
    passwordField.value = 'minijeumdp123#?!';
    passwordField.dispatchEvent(new Event('input')); // Met à jour la barre de force
});

//Bouton afficher/masquer le mot de passe
const togglePasswordBtn = document.getElementById('togglePassword');
const eyeIcon = document.getElementById('eyeIcon');

togglePasswordBtn.addEventListener('click', function (event) {
    event.preventDefault();
    if (passwordField.type === 'password') {
        passwordField.type = 'text';
        eyeIcon.src = 'oeilferme.png';
        eyeIcon.alt = 'Masquer';
    } else {
        passwordField.type = 'password';
        eyeIcon.src = 'oeil.svg';
        eyeIcon.alt = 'Afficher';
    }
});

// Ajout d'une alerte lors de la validation du formulaire pour voir si le mot de passe est faible, moyen ou fort
const passwordForm = document.getElementById('passwordForm');

passwordForm.addEventListener('submit', function(event) {
    event.preventDefault();
    const nomutilisateur = document.getElementById('username').value;
    const password = passwordField.value;
    const strength = calculatePasswordStrength(password);
    
    let strengthLevel;
    if (strength === 0 || strength < 50) {
        strengthLevel = 'faible';
        alert("pshhuut " + nomutilisateur + ", ton mot de passe est " + strengthLevel + ", essaie de le renforcer !");
    } else if (strength < 80) {
        strengthLevel = 'moyen';
        alert("pshhuut " + nomutilisateur + ", ton mot de passe est " + strengthLevel + ", essaie de le renforcer un peu !");
    } else {
        strengthLevel = 'fort';
        alert("pshhuut " + nomutilisateur + ", ton mot de passe est " + strengthLevel + " et sécurisé");
    }
});

// Bouton connexion 
const loginButton = document.getElementById('login-link');
loginButton.addEventListener('click', function(event) {
    event.preventDefault();
    alert("Oups ! Ce n'est que du JS, peut etre une prochaine fois pour la connexion. :(");
});

// Alert si l'utilisateur quitte la page
window.addEventListener('beforeunload', function (e) {
    e.preventDefault();
    e.returnValue = 'ANNONCE un magnifique utilisateur est sur le point de quitter la page ! Voulez-vous vraiment partir ? ;(';
    return '';
});


