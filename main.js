// Elementos del DOM
const appButtons = document.querySelectorAll('.app-btn');
const countrySelect = document.getElementById('countrySelect');
const phoneNumberInput = document.getElementById('phoneNumber');
const openChatBtn = document.getElementById('openChat');
const errorMessage = document.getElementById('errorMessage');
const btnIcon = document.getElementById('btnIcon');
const btnText = document.getElementById('btnText');

// Estado de la aplicación
let selectedApp = 'whatsapp'; // Por defecto WhatsApp

// Inicializar la aplicación
function init() {
    loadSavedCountry();
    setupEventListeners();
}

// Cargar país guardado del localStorage
function loadSavedCountry() {
    const savedCountry = localStorage.getItem('selectedCountryCode');
    if (savedCountry) {
        countrySelect.value = savedCountry;
    }
}

// Guardar país en localStorage
function saveCountry(countryCode) {
    localStorage.setItem('selectedCountryCode', countryCode);
}

// Configurar event listeners
function setupEventListeners() {
    // Botones de selección de app
    appButtons.forEach(btn => {
        btn.addEventListener('click', () => handleAppSelection(btn));
    });

    // Selector de país
    countrySelect.addEventListener('change', (e) => {
        saveCountry(e.target.value);
    });

    // Input de teléfono - solo números
    phoneNumberInput.addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/\D/g, '');
        errorMessage.classList.remove('show');
        phoneNumberInput.classList.remove('error');
    });

    // Detectar Enter
    phoneNumberInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            openChat();
        }
    });

    // Botón principal
    openChatBtn.addEventListener('click', openChat);
}

// Manejar selección de aplicación
function handleAppSelection(btn) {
    // Remover clase active de todos los botones
    appButtons.forEach(b => b.classList.remove('active'));
    
    // Agregar clase active al botón seleccionado
    btn.classList.add('active');
    
    // Actualizar aplicación seleccionada
    selectedApp = btn.dataset.app;
    
    // Actualizar UI del botón principal
    updateButtonUI();
}

// Actualizar UI del botón principal según la app seleccionada
function updateButtonUI() {
    if (selectedApp === 'whatsapp') {
        btnIcon.innerHTML = '<i class="fab fa-whatsapp"></i>';
        btnText.textContent = 'Abrir WhatsApp';
        openChatBtn.classList.remove('telegram');
    } else {
        btnIcon.innerHTML = '<i class="fab fa-telegram"></i>';
        btnText.textContent = 'Abrir Telegram';
        openChatBtn.classList.add('telegram');
    }
}

// Función principal para abrir chat
function openChat() {
    const countryCode = countrySelect.value;
    const phoneNumber = phoneNumberInput.value.trim();

    // Validación
    if (!phoneNumber) {
        showError('Por favor ingresa un número de teléfono');
        return;
    }

    if (phoneNumber.length < 7) {
        showError('Por favor ingresa un número válido (mínimo 7 dígitos)');
        return;
    }

    // Construir número completo
    const fullNumber = countryCode + phoneNumber;

    // Crear URL según la aplicación
    let chatUrl;
    if (selectedApp === 'whatsapp') {
        chatUrl = `https://wa.me/${fullNumber}`;
    } else {
        chatUrl = `https://t.me/+${fullNumber}`;
    }

    // Abrir chat
    window.open(chatUrl, '_blank');

    // Feedback visual
    const originalIcon = btnIcon.innerHTML;
    const originalText = btnText.textContent;
    
    btnIcon.innerHTML = '<i class="fas fa-check"></i>';
    btnText.textContent = selectedApp === 'whatsapp' ? '¡Abriendo WhatsApp!' : '¡Abriendo Telegram!';
    
    if (selectedApp === 'whatsapp') {
        openChatBtn.style.background = '#20b858';
    } else {
        openChatBtn.style.background = '#0077b3';
    }

        
    if (selectedApp === 'whatsapp') {
        openChatBtn.style.background = '#20b858';
    } else {
        openChatBtn.style.background = '#0077b3';
    }

    setTimeout(() => {
        btnIcon.innerHTML = originalIcon;
        btnText.textContent = originalText;
        if (selectedApp === 'whatsapp') {
            openChatBtn.style.background = '#25D366';
        } else {
            openChatBtn.style.background = '#0088cc';
        }
    }, 2000);
}

// Mostrar mensaje de error
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.add('show');
    phoneNumberInput.classList.add('error');
    phoneNumberInput.focus();
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', init);