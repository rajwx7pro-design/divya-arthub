/* ========================================
   ARTIST DIVYA STUDIO - APPLICATION CORE
   ======================================== */

// --- EMAILJS CONFIG ---
const EMAILJS_CONFIG = {
    publicKey: "8TlxQI7A70xH8y0QX",
    serviceId: "service_divya_otp",
    templateId: "template_7t07c47"
};

// Initialize EmailJS - safe to call multiple times
function initEmailJS() {
    if (typeof emailjs !== 'undefined') {
        emailjs.init({ publicKey: EMAILJS_CONFIG.publicKey });
        console.log('EmailJS initialized successfully');
        return true;
    } else {
        console.warn('EmailJS SDK not loaded');
        return false;
    }
}

// Ensure EmailJS is initialized before sending
function ensureEmailJS() {
    if (!emailJSEnabled) {
        emailJSEnabled = initEmailJS();
    }
    return emailJSEnabled;
}

let emailJSEnabled = false;

// --- OTP STATE (in-memory, not localStorage for security) ---
const otpState = {
    email: null,
    otp: null,
    expiry: 0,
    resendTimer: null
};

// --- STATE MANAGEMENT ---
const state = {
    // Services (Custom Art & Event Bookings) - 4 services only
    services: [
        {
            id: 's1',
            name: "Pencil Sketch",
            category: "sketch",
            baseRate: 18,
            delivery: "5-7 days",
            image: "image/service/pencil-sketch.png",
            fallbackImage: "image/service/pencil-sketch.png",
            a4price: 1999, a3price: 2499,
            a4mrp: 2999, a3mrp: 3749,
            a4token: 799, a3token: 999,
            area: "all-india"
        },
        {
            id: 's2',
            name: "Blood Sketch",
            category: "sketch",
            baseRate: 18,
            delivery: "5-7 days",
            image: "image/service/blood-sketch.png",
            fallbackImage: "image/service/blood-sketch.png",
            a4price: 1999, a3price: 2499,
            a4mrp: 2999, a3mrp: 3749,
            a4token: 799, a3token: 999,
            area: "all-india"
        },
        {
            id: 's3',
            name: "Mehandi Design",
            category: "event",
            basePrice: 2999,
            mrp: 4499,
            token: 1199,
            delivery: "On-Site",
            image: "image/service/mehandi-design.png",
            fallbackImage: "image/service/mehandi-design.png",
            area: "parbhani-only"
        },
        {
            id: 's4',
            name: "Rangoli Art",
            category: "event",
            basePrice: 2999,
            mrp: 4499,
            token: 1199,
            delivery: "On-Site",
            image: "image/service/rangoli-art.png",
            fallbackImage: "image/service/rangoli-art.png",
            area: "parbhani-only"
        }
    ],

    // Products (Traditional & Handmade Jewellery) - 5 exact pieces from image/product/
    products: [
        {
            id: 'p1',
            name: "Kesar-Moti Vati Saaj Set (Necklace & Earrings)",
            price: 149,
            mrp: 299,
            image: "image/product/Kesar-Moti Vati Saaj Set Necklace Earrings.png",
            fallbackImage: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=500&fit=crop&crop=center",
            delivery: "3-5 days"
        },
        {
            id: 'p2',
            name: "Kesar Moti Saaj Necklace and Earrings",
            price: 149,
            mrp: 299,
            image: "image/product/kesar moti Saaj Nacklace and Earrings.png",
            fallbackImage: "https://images.unsplash.com/photo-1599643478518-17458e7b48a7?w=400&h=500&fit=crop&crop=center",
            delivery: "3-5 days"
        },
        {
            id: 'p3',
            name: "Niharika Moti Saaj Set (Necklace and Earrings)",
            price: 149,
            mrp: 299,
            image: "image/product/Niharika Moti Saaj Set Nacklace and Earrings.png",
            fallbackImage: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=500&fit=crop&crop=center",
            delivery: "3-5 days"
        },
        {
            id: 'p4',
            name: "Panchamrit Moti Phool Set (Necklace, Earrings and Ring)",
            price: 149,
            mrp: 299,
            image: "image/product/Panchamrit Moti Phool Set (Necklace, Earrings and Ring).png",
            fallbackImage: "https://images.unsplash.com/photo-1630019852942-f89202989a53?w=400&h=500&fit=crop&crop=center",
            delivery: "3-5 days"
        },
        {
            id: 'p5',
            name: "Rani-Moti Chinchpeti Set (Earrings and Ring)",
            price: 149,
            mrp: 299,
            image: "image/product/Rani-Moti Chinchpeti Set  Earrings and Ring.png",
            fallbackImage: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=400&h=500&fit=crop&crop=center",
            delivery: "3-5 days"
        }
    ],

    reviews: [
        { name: "Anjali Sharma", location: "Mumbai", rating: 5, text: "The pencil sketch was so realistic! It was the perfect anniversary gift for my parents.", service: "Pencil Sketch" },
        { name: "Rahul Verma", location: "Delhi", rating: 5, text: "The blood art keepsake is incredibly unique. Divya's attention to detail is mind-blowing!", service: "Blood Sketch" },
        { name: "Sneha Reddy", location: "Hyderabad", rating: 5, text: "Divya's bridal Mehndi is out of this world. The color was deep and the design was so intricate.", service: "Mehandi Design" },
        { name: "Priya Nair", location: "Bangalore", rating: 5, text: "Beautiful handcrafted jewellery, perfectly captured my festive style. Highly recommended!", service: "Handmade Jewellery" }
    ],
    user: JSON.parse(localStorage.getItem('dah_user')) || null,
    orders: JSON.parse(localStorage.getItem('dah_orders')) || [],
    blocks: JSON.parse(localStorage.getItem('dah_blocks')) || [],
    chats: JSON.parse(localStorage.getItem('dah_chats')) || {},
    adminMobile: ["8928082194", "9307952219"],
    adminImages: JSON.parse(localStorage.getItem('dah_admin_images')) || {},
    savedProfiles: JSON.parse(localStorage.getItem('divya_saved_profiles')) || {}
};

// --- PARBHANI PINCODE VALIDATION ---
const PARBHANI_PINCODES = [
    '431401', '431402',
    ...Array.from({length: 42}, (_, i) => String(431501 + i).padStart(6, '0')) // 431501-431542
];

function isParbhaniPincode(pincode) {
    return PARBHANI_PINCODES.includes(pincode);
}

function isParbhaniCity(city) {
    return city.toLowerCase().includes('parbhani');
}

function isMaharashtraPincode(pincode) {
    const pin = parseInt(pincode);
    return pin >= 400001 && pin <= 445402;
}

function isMaharashtraState(state) {
    return state.toLowerCase().includes('maharashtra');
}

function isMetroOrNeighboringState(state) {
    const metroStates = ['gujarat', 'karnataka', 'telangana', 'madhya pradesh', 'goa', 'delhi', 'haryana', 'rajasthan', 'chhattisgarh'];
    return metroStates.some(s => state.toLowerCase().includes(s));
}

// --- DELIVERY CHARGE CALCULATION ---
function calculateDeliveryCharge(addressData) {
    const { pincode, city, state } = addressData;

    // Parbhani Local
    if (isParbhaniPincode(pincode) || isParbhaniCity(city)) {
        return { charge: 49, zone: 'Parbhani Local', badge: 'badge-parbhani-only' };
    }

    // Rest of Maharashtra
    if (isMaharashtraPincode(pincode) || isMaharashtraState(state)) {
        return { charge: 99, zone: 'Maharashtra', badge: 'badge-all-india' };
    }

    // Metro & Neighboring States
    if (isMetroOrNeighboringState(state)) {
        return { charge: 99, zone: 'Metro / Neighboring State', badge: 'badge-all-india' };
    }

    // Rest of India
    return { charge: 149, zone: 'All India', badge: 'badge-all-india' };
}

// --- PRICE ROUNDING HELPER (to .49 or .99) ---
function roundTo49or99(amount) {
    const rounded = Math.round(amount);
    const lastDigit = rounded % 10;

    if (lastDigit <= 2) {
        return rounded - lastDigit - 1; // e.g., 799.6 -> 799
    } else if (lastDigit <= 7) {
        return rounded - lastDigit + 4; // e.g., 1199.6 -> 1199
    } else {
        return rounded - lastDigit + 9; // e.g., 199 -> 199
    }
}

// Calculate 40% token rounded to .49/.99
function calculateToken(price) {
    return roundTo49or99(price * 0.4);
}

// Calculate custom sketch price
function calculateCustomSketchPrice(height, width, rate) {
    const sqIn = height * width;
    const rawPrice = sqIn * rate;
    return roundTo49or99(rawPrice);
}

// --- INITIALIZATION ---
function initApp() {
    emailJSEnabled = initEmailJS();
    initUI();
    renderServices();
    renderProducts();
    renderReviews();
    checkNavbarScroll();
    // Load saved profiles from localStorage (persistent, survives logout)
    if (!state.savedProfiles) {
        state.savedProfiles = JSON.parse(localStorage.getItem('divya_saved_profiles')) || {};
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

function initUI() {
    // Auth
    document.getElementById('send-otp-btn').addEventListener('click', handleSendOtp);
    document.getElementById('verify-otp-btn').addEventListener('click', handleVerifyOtp);
    document.getElementById('resend-otp-btn').addEventListener('click', handleResendOtp);
    document.getElementById('back-to-auth').addEventListener('click', () => showAuthStep(1));
    document.getElementById('save-profile-btn').addEventListener('click', handleSaveProfile);
    document.getElementById('back-to-otp').addEventListener('click', () => showAuthStep(2));
    document.getElementById('logout-btn').addEventListener('click', handleLogout);
    document.getElementById('my-orders-btn').addEventListener('click', openOrdersModal);
    document.getElementById('chat-btn').addEventListener('click', openChatModal);

    // Navbar
    updateNavbarUI();

    // Modals
    document.querySelectorAll('.modal-close').forEach(btn => btn.addEventListener('click', closeModals));
    document.getElementById('overlay').addEventListener('click', closeModals);

    // Modal back buttons
    document.getElementById('booking-back-btn').addEventListener('click', handleBookingBack);
    document.getElementById('product-order-back-btn').addEventListener('click', handleProductOrderBack);

    // Admin Panel
    document.getElementById('footer-admin-link').addEventListener('click', (e) => { e.preventDefault(); openAdminPanel(); });
    document.getElementById('admin-panel-btn').addEventListener('click', openAdminPanel);
    document.querySelectorAll('.admin-tab').forEach(tab => tab.addEventListener('click', switchAdminTab));

    // Service Booking Form
    document.getElementById('booking-form').addEventListener('submit', handleBookingSubmit);
    document.getElementById('booking-size-variant').addEventListener('change', updateBookingPrice);
    document.getElementById('booking-event-date').addEventListener('change', updateTimeSlots);

    // Address validation for Mehandi/Rangoli
    document.getElementById('booking-pincode').addEventListener('input', validateParbhaniAddress);
    document.getElementById('booking-city').addEventListener('input', validateParbhaniAddress);

    // Product Order Form
    document.getElementById('product-order-form').addEventListener('submit', handleProductOrderSubmit);
    document.getElementById('qty-decrease').addEventListener('click', () => adjustProductQuantity(-1));
    document.getElementById('qty-increase').addEventListener('click', () => adjustProductQuantity(1));
    document.getElementById('product-order-quantity').addEventListener('input', updateProductPrice);

    // Delivery estimator live updates
    document.getElementById('product-order-pincode').addEventListener('input', updateDeliveryEstimate);
    document.getElementById('product-order-city').addEventListener('input', updateDeliveryEstimate);
    document.getElementById('product-order-address').addEventListener('input', updateDeliveryEstimate);

    // WhatsApp Handoff
    document.getElementById('whatsapp-handoff-btn').addEventListener('click', whatsappHandoff);
    document.getElementById('view-orders-btn').addEventListener('click', () => { closeModals(); openOrdersModal(); });

    // Chat
    document.getElementById('chat-send-btn').addEventListener('click', sendChatMessage);
    document.getElementById('chat-input').addEventListener('keypress', (e) => { if(e.key === 'Enter') sendChatMessage(); });

    // Admin Pricing
    document.getElementById('pricing-table').addEventListener('change', handlePricingChange);
    document.getElementById('product-pricing-table').addEventListener('change', handleProductPricingChange);

    // Admin Holidays
    document.getElementById('add-full-day-block').addEventListener('click', addFullDayBlock);
    document.getElementById('add-time-block').addEventListener('click', addTimeBlock);

    // Admin Bookings
    document.getElementById('admin-bookings-body').addEventListener('change', handleBookingStatusChange);

    // Admin Chat
    document.getElementById('admin-chat-list').addEventListener('click', handleAdminChatClick);

    // Admin Notifications
    document.getElementById('notification-type').addEventListener('change', toggleTargetedCustomer);
    document.getElementById('send-notification-btn').addEventListener('click', sendNotification);

    // Image Upload
    document.getElementById('image-upload-trigger').addEventListener('click', () => document.getElementById('image-upload-input').click());
    document.getElementById('image-upload-input').addEventListener('change', handleImageUpload);
    document.getElementById('image-upload-save').addEventListener('click', saveAdminImage);

    // OTP Input Auto-focus
    setupOtpInputs('otp-inputs');

    // Browser back button handling for modals
    window.addEventListener('popstate', handlePopState);
}

// --- NAVBAR & AUTH ---
function updateNavbarUI() {
    const navActions = document.getElementById('nav-actions');
    const user = state.user;

    if (user) {
        navActions.innerHTML = `
            <div class="user-avatar" id="user-profile-toggle">${user.name.charAt(0)}</div>
        `;
        document.getElementById('dropdown-user-name').textContent = user.name;
        document.getElementById('dropdown-user-mobile').textContent = user.email || user.mobile;
        if (user.isAdmin) {
            document.getElementById('admin-panel-btn').classList.remove('hidden');
        } else {
            document.getElementById('admin-panel-btn').classList.add('hidden');
        }
        document.getElementById('user-profile-toggle').addEventListener('click', () => {
            document.getElementById('user-dropdown').classList.toggle('hidden');
        });
    } else {
        navActions.innerHTML = `<button class="auth-btn" id="login-trigger">Sign In</button>`;
        document.getElementById('login-trigger').addEventListener('click', () => openModal('auth-modal'));
    }
}

// --- EMAILJS GMAIL OTP ---
function generateOtp() {
    const array = new Uint32Array(1);
    crypto.getRandomValues(array);
    return String(array[0] % 1000000).padStart(6, '0');
}

function setOtpState(email, otp) {
    otpState.email = email;
    otpState.otp = otp;
    otpState.expiry = Date.now() + 10 * 60 * 1000; // 10 minutes

    // Persist to sessionStorage so it survives tab reload (e.g., user switching to Gmail app)
    const pendingOtp = {
        email: email.trim().toLowerCase(),
        otp: String(otp),
        expiresAt: otpState.expiry
    };
    sessionStorage.setItem('divya_pending_otp', JSON.stringify(pendingOtp));
}

function clearOtpState() {
    otpState.email = null;
    otpState.otp = null;
    otpState.expiry = 0;
    if (otpState.resendTimer) {
        clearInterval(otpState.resendTimer);
        otpState.resendTimer = null;
    }
    // Clear sessionStorage as well
    sessionStorage.removeItem('divya_pending_otp');
}

// Load pending OTP from sessionStorage (fallback for tab reload scenarios)
function loadPendingOtpFromStorage() {
    try {
        const stored = sessionStorage.getItem('divya_pending_otp');
        if (!stored) return null;
        const parsed = JSON.parse(stored);
        if (!parsed || !parsed.email || !parsed.otp || !parsed.expiresAt) return null;
        return parsed;
    } catch (e) {
        console.warn('Failed to parse sessionStorage OTP:', e);
        return null;
    }
}

function getOtpState() {
    // First check in-memory state
    if (otpState.otp && otpState.email && otpState.expiry > Date.now()) {
        return otpState;
    }
    // Fallback to sessionStorage if memory was reset
    const stored = loadPendingOtpFromStorage();
    if (stored && stored.expiresAt > Date.now()) {
        return {
            email: stored.email,
            otp: stored.otp,
            expiry: stored.expiresAt
        };
    }
    return null;
}

function isOtpValid(inputOtp) {
    const state = getOtpState();
    if (!state) return false;
    const storedOtp = String(state.otp).trim();
    const normalizedInput = inputOtp.replace(/\D/g, '').trim();
    return storedOtp === normalizedInput;
}

function isOtpExpired() {
    const state = getOtpState();
    if (!state) return true;
    return Date.now() > state.expiry;
}

async function sendOtpEmail(email, otp) {
    if (!emailJSEnabled) {
        throw new Error('EmailJS not initialized');
    }

    const templateParams = {
        email: email,
        passcode: otp,
        time: "10 minutes"
    };

    return emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, templateParams);
}

async function handleSendOtp() {
    const email = document.getElementById('auth-email').value.trim().toLowerCase();

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return showToast("Enter a valid Gmail/Email address");
    }

    document.getElementById('otp-email-display').textContent = email;

    // Show loading state
    const sendBtn = document.getElementById('send-otp-btn');
    const btnText = sendBtn.querySelector('.btn-text');
    const btnLoading = sendBtn.querySelector('.btn-loading');
    sendBtn.disabled = true;
    btnText.classList.add('hidden');
    btnLoading.classList.remove('hidden');

    // Hide error message
    document.getElementById('otp-error').style.display = 'none';

    try {
        // Ensure EmailJS is initialized (lazy init if CDN loaded async)
        if (!ensureEmailJS()) {
            throw new Error('EmailJS failed to initialize');
        }

        const otp = generateOtp();
        await sendOtpEmail(email, otp);
        setOtpState(email, otp);

        btnText.classList.remove('hidden');
        btnLoading.classList.add('hidden');
        sendBtn.disabled = false;

        showAuthStep(2);
        startResendTimer();
        showToast('OTP sent successfully to your email');
    } catch (error) {
        console.error('EmailJS send error:', error);
        btnText.classList.remove('hidden');
        btnLoading.classList.add('hidden');
        sendBtn.disabled = false;

        let errorMsg = 'Failed to send OTP. ';
        if (error.status === 400) {
            errorMsg += 'Invalid request. Please check your email and try again.';
        } else if (error.status === 429) {
            errorMsg += 'Too many requests. Please wait before trying again.';
        } else if (error.status >= 500) {
            errorMsg += 'Email service temporarily unavailable. Please try again later.';
        } else if (error.message?.includes('network') || error.message?.includes('fetch')) {
            errorMsg += 'Network error. Please check your connection.';
        } else {
            errorMsg += error.message || 'Please try again.';
        }

        showToast(errorMsg);
    }
}

async function handleVerifyOtp() {
    const email = document.getElementById('auth-email').value.trim().toLowerCase();
    const enteredOtp = Array.from(document.getElementById('otp-inputs').querySelectorAll('input')).map(i => i.value).join('');

    if (enteredOtp.length !== 6) {
        return showToast("Enter 6-digit OTP");
    }

    const errorEl = document.getElementById('otp-error');
    errorEl.style.display = 'none';

    // Check expiry
    if (isOtpExpired()) {
        errorEl.textContent = 'OTP has expired. Please request a new one.';
        errorEl.style.display = 'block';
        clearOtpState();
        return;
    }

    // Get OTP state (from memory or sessionStorage fallback)
    const otpState = getOtpState();
    if (!otpState) {
        errorEl.textContent = 'OTP not found. Please request a new one.';
        errorEl.style.display = 'block';
        return;
    }

    // Compare emails case-insensitively
    if (otpState.email.toLowerCase() !== email) {
        errorEl.textContent = 'Email mismatch. Please try again.';
        errorEl.style.display = 'block';
        return;
    }

    // Compare OTPs (normalize both)
    const storedOtp = String(otpState.otp).trim();
    const normalizedInput = enteredOtp.replace(/\D/g, '').trim();

    if (storedOtp !== normalizedInput) {
        errorEl.textContent = 'Invalid OTP. Please check the 6-digit code and try again.';
        errorEl.style.display = 'block';
        return;
    }

    // Valid OTP - check if returning user with saved profile
    clearOtpState(); // Clears both memory and sessionStorage
    const savedProfile = state.savedProfiles[email];

    if (savedProfile && savedProfile.name && savedProfile.mobile) {
        // Returning user - log in immediately with saved profile
        const isAdmin = email.toLowerCase() === 'rajwx7pro@gmail.com';
        const user = {
            name: savedProfile.name,
            email: email,
            mobile: savedProfile.mobile,
            isAdmin
        };
        state.user = user;
        localStorage.setItem('dah_user', JSON.stringify(user));
        updateNavbarUI();
        closeModals();
        showToast(`Welcome back, ${savedProfile.name}!`);
    } else {
        // First-time user - show Step 3 for profile completion
        showAuthStep(3);
    }
}

function handleResendOtp() {
    const email = document.getElementById('auth-email').value.trim().toLowerCase();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return showToast("Enter a valid Gmail/Email address");
    }

    handleSendOtp();
}

async function handleSaveProfile() {
    const email = document.getElementById('auth-email').value.trim().toLowerCase();
    const name = document.getElementById('auth-fullname').value.trim();
    const mobile = document.getElementById('auth-mobile').value.trim();

    if (!name) {
        return showToast("Enter your full name");
    }
    if (!mobile || !/^[6-9]\d{9}$/.test(mobile)) {
        return showToast("Enter a valid 10-digit Indian mobile number");
    }

    const errorEl = document.getElementById('profile-error');
    errorEl.style.display = 'none';

    const saveBtn = document.getElementById('save-profile-btn');
    const btnText = saveBtn.querySelector('.btn-text');
    const btnLoading = saveBtn.querySelector('.btn-loading');
    saveBtn.disabled = true;
    btnText.classList.add('hidden');
    btnLoading.classList.remove('hidden');

    try {
        const isAdmin = email.toLowerCase() === 'rajwx7pro@gmail.com';

        // Save to persistent profiles
        state.savedProfiles[email] = { name, mobile, email };
        localStorage.setItem('divya_saved_profiles', JSON.stringify(state.savedProfiles));

        // Create user session
        const user = { name, email, mobile, isAdmin };
        state.user = user;
        localStorage.setItem('dah_user', JSON.stringify(user));

        btnText.classList.remove('hidden');
        btnLoading.classList.add('hidden');
        saveBtn.disabled = false;

        updateNavbarUI();
        closeModals();
        showToast(`Welcome, ${name}!`);
    } catch (error) {
        console.error('Profile save error:', error);
        btnText.classList.remove('hidden');
        btnLoading.classList.add('hidden');
        saveBtn.disabled = false;
        showToast('Failed to save profile. Please try again.');
    }
}

function showAuthStep(step) {
    document.getElementById('auth-step-1').classList.toggle('hidden', step !== 1);
    document.getElementById('auth-step-2').classList.toggle('hidden', step !== 2);
    document.getElementById('auth-step-3').classList.toggle('hidden', step !== 3);

    if (step === 1) {
        clearOtpState(); // Clears both memory and sessionStorage
        // Clear OTP inputs
        document.querySelectorAll('#otp-inputs input').forEach(input => {
            input.value = '';
            input.classList.remove('filled');
        });
        // Focus email input
        setTimeout(() => document.getElementById('auth-email').focus(), 100);
    } else if (step === 2) {
        // Focus first OTP input
        setTimeout(() => document.querySelector('#otp-inputs input').focus(), 100);
    } else if (step === 3) {
        // Focus name input
        setTimeout(() => document.getElementById('auth-fullname').focus(), 100);
    }
}

function startResendTimer() {
    let sec = 30;
    const btn = document.getElementById('resend-otp-btn');
    const timer = document.getElementById('resend-timer');

    if (otpState.resendTimer) {
        clearInterval(otpState.resendTimer);
    }

    btn.disabled = true;
    timer.textContent = sec;

    otpState.resendTimer = setInterval(() => {
        sec--;
        timer.textContent = sec;
        if (sec <= 0) {
            clearInterval(otpState.resendTimer);
            otpState.resendTimer = null;
            btn.disabled = false;
        }
    }, 1000);
}

function handleLogout() {
    state.user = null;
    localStorage.removeItem('dah_user');
    // Note: divya_saved_profiles is kept intact in localStorage
    updateNavbarUI();
    document.getElementById('user-dropdown').classList.add('hidden');
    showToast("Logged out");
}

function setupOtpInputs(containerId) {
    const container = document.getElementById(containerId);
    const inputs = container.querySelectorAll('input');
    inputs.forEach((input, index) => {
        input.addEventListener('input', (e) => {
            if (e.inputType === 'deleteContentBackward') return;
            if (input.value.length === 1 && index < inputs.length - 1) {
                inputs[index + 1].focus();
            }
            if (input.value) input.classList.add('filled');
            else input.classList.remove('filled');
        });
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Backspace' && !input.value && index > 0) {
                inputs[index - 1].focus();
            }
        });
        // Handle paste: distribute 6 digits across 6 inputs
        input.addEventListener('paste', (e) => {
            e.preventDefault();
            const pastedData = e.clipboardData.getData('text').replace(/\D/g, '').trim();
            if (pastedData.length >= 6) {
                const sixDigits = pastedData.slice(0, 6);
                inputs.forEach((inp, i) => {
                    inp.value = sixDigits[i] || '';
                    inp.classList.add('filled');
                });
                inputs[5].focus();
            }
        });
    });
}

// --- RENDER SERVICES ---
function renderServices() {
    const grid = document.getElementById('services-grid');
    grid.innerHTML = state.services.map(s => {
        let pricingHtml = '';
        let badgeClass = s.area === 'parbhani-only' ? 'badge-parbhani-only' : 'badge-all-india';
        let badgeText = s.area === 'parbhani-only' ? 'Parbhani Only' : 'All Over India Delivery';

        if (s.category === 'sketch') {
            pricingHtml = `
                <div class="price-row"><span class="price-mrp">A4: MRP ₹${s.a4mrp.toLocaleString()} | A3: MRP ₹${s.a3mrp.toLocaleString()}</span></div>
                <div class="price-row"><span class="price-studio">A4: ₹${s.a4price.toLocaleString()} | A3: ₹${s.a3price.toLocaleString()}</span></div>
                <div class="price-row"><span class="price-token">Token: ₹${s.a4token} / ₹${s.a3token}</span></div>
            `;
        } else {
            pricingHtml = `
                <div class="price-row"><span class="price-mrp">MRP ₹${s.mrp.toLocaleString()}</span></div>
                <div class="price-row"><span class="price-studio">Studio Price: ₹${s.basePrice.toLocaleString()}</span></div>
                <div class="price-row"><span class="price-token">Booking Token: ₹${s.token}</span></div>
            `;
        }
        // Check if admin image is an external URL for the 4 core services - if so, ignore it and use local
        const adminImg = state.adminImages[s.name];
        const isExternalUrl = adminImg && (adminImg.startsWith('http://') || adminImg.startsWith('https://'));
        const coreServices = ['Pencil Sketch', 'Blood Sketch', 'Mehandi Design', 'Rangoli Art'];
        const imgSrc = (coreServices.includes(s.name) && isExternalUrl) ? s.image : (adminImg || s.image);
        return `
        <div class="service-card">
            <div class="service-img">
                <img src="${imgSrc}" alt="${s.name}" onerror="this.onerror=null; this.src='${s.fallbackImage}';">
                <span class="service-badge ${badgeClass}">${badgeText}</span>
            </div>
            <div class="service-info">
                <h3>${s.name}</h3>
                <p class="service-desc">Professional ${s.category} services for your home and special events.</p>
                <div class="service-pricing">${pricingHtml}</div>
                <button class="btn btn-primary service-btn" onclick="openBooking('${s.id}')">Book Now</button>
            </div>
        </div>
        `;
    }).join('');
}

// --- RENDER PRODUCTS ---
function renderProducts() {
    const grid = document.getElementById('products-grid');
    grid.innerHTML = state.products.map(p => {
        const imgSrc = state.adminImages[p.name] || p.image;
        const fallbackSrc = p.fallbackImage || "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=500&fit=crop&crop=center";
        return `
        <div class="product-card" data-product-id="${p.id}">
            <div class="product-img">
                <img src="${imgSrc}" alt="${p.name}" onerror="this.onerror=null; this.src='${fallbackSrc}';">
                <span class="product-badge badge-all-india">All Over India Delivery</span>
            </div>
            <div class="product-info">
                <h3>${p.name}</h3>
                <p class="product-desc">Traditional kesar moti pearl jewellery set, handcrafted with intricate detail.</p>
                <div class="product-pricing">
                    <div class="product-price-row">
                        <span class="product-mrp">MRP ₹${p.mrp}</span>
                        <span class="product-price">₹${p.price}</span>
                    </div>
                </div>
                <button class="btn btn-primary product-btn" onclick="openProductOrder('${p.id}')">Order Product</button>
            </div>
        </div>
        `;
    }).join('');
}

// --- SERVICE BOOKING LOGIC ---
let activeService = null;
let bookingStep = 1;

function openBooking(serviceId) {
    if (!state.user) return openModal('auth-modal');

    activeService = state.services.find(s => s.id === serviceId);
    document.getElementById('booking-title').textContent = `Book ${activeService.name}`;
    bookingStep = 1;

    // Auto-fill user details from saved profile
    const savedProfile = state.savedProfiles[state.user.email?.toLowerCase()];
    const userName = state.user.name || savedProfile?.name || '';
    const userMobile = state.user.mobile || savedProfile?.mobile || '';

    // UI setup
    const sizeSelect = document.getElementById('booking-size-variant');

    if (activeService.category === 'sketch') {
        // Only A4 and A3 - no custom size
        sizeSelect.innerHTML = '<option value="A4">A4 Size (210×297mm) - ₹1,999</option><option value="A3">A3 Size (297×420mm) - ₹2,499</option>';
        document.getElementById('size-variant-group').classList.remove('hidden');
        document.getElementById('event-datetime-group').classList.add('hidden');
    } else {
        // Mehandi/Rangoli - no size/variant selector
        document.getElementById('size-variant-group').classList.add('hidden');
        document.getElementById('event-datetime-group').classList.remove('hidden');
    }

    // Set min date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    document.getElementById('booking-event-date').min = tomorrow.toISOString().split('T')[0];
    document.getElementById('booking-event-date').value = tomorrow.toISOString().split('T')[0];

    // Clear validation message
    document.getElementById('parbhani-validation-msg').classList.add('hidden');

    // Clear form but keep name/mobile
    document.getElementById('booking-form').reset();
    document.getElementById('booking-name').value = userName;
    document.getElementById('booking-mobile').value = userMobile;

    updateTimeSlots();
    updateBookingPrice();

    // Push state for browser back button
    history.pushState({ modal: 'booking', step: 1 }, '', '#booking');
    openModal('booking-modal');
    lockBodyScroll(true);
}

function handleBookingBack() {
    if (bookingStep > 1) {
        bookingStep--;
        // Navigate back within modal
    } else {
        closeModals();
    }
}

function validateParbhaniAddress() {
    if (!activeService || activeService.area !== 'parbhani-only') {
        document.getElementById('parbhani-validation-msg').classList.add('hidden');
        return true;
    }

    const pincode = document.getElementById('booking-pincode').value;
    const city = document.getElementById('booking-city').value;

    const isValid = isParbhaniPincode(pincode) || isParbhaniCity(city);
    const msgEl = document.getElementById('parbhani-validation-msg');

    if (pincode.length === 6 || city.length > 2) {
        msgEl.classList.toggle('hidden', isValid);
    } else {
        msgEl.classList.add('hidden');
    }

    // Disable/enable submit button
    const submitBtn = document.querySelector('#booking-form button[type="submit"]');
    submitBtn.disabled = !isValid;

    return isValid;
}

function updateBookingPrice() {
    if (!activeService) return;

    let mrp = 0, studio = 0, token = 0;

    if (activeService.category === 'sketch') {
        const sizeVariant = document.getElementById('booking-size-variant').value;
        if (sizeVariant === 'A4') {
            studio = activeService.a4price; mrp = activeService.a4mrp; token = activeService.a4token;
        } else if (sizeVariant === 'A3') {
            studio = activeService.a3price; mrp = activeService.a3mrp; token = activeService.a3token;
        }
    } else {
        // Mehandi/Rangoli - fixed price
        studio = activeService.basePrice;
        mrp = activeService.mrp;
        token = activeService.token;
    }

    document.getElementById('price-mrp').textContent = `₹${mrp.toLocaleString()}`;
    document.getElementById('price-studio').textContent = `₹${studio.toLocaleString()}`;
    document.getElementById('price-token').textContent = `₹${token.toLocaleString()}`;
    document.getElementById('price-balance').textContent = `₹${(studio - token).toLocaleString()}`;
}

function updateTimeSlots() {
    const date = document.getElementById('booking-event-date').value;
    const select = document.getElementById('booking-start-time');
    select.innerHTML = '';

    const blocked = state.blocks.filter(b => {
        if (b.type === 'full') return b.date === date;
        if (b.type === 'time') return b.date === date;
        return false;
    });

    const blockedHours = new Set();
    blocked.forEach(b => {
        if (b.type === 'time') {
            const start = parseInt(b.start.split(':')[0]);
            const end = parseInt(b.end.split(':')[0]);
            for (let h = start; h < end; h++) blockedHours.add(h);
        }
    });

    // Time slots: 7:00 AM to 9:00 PM (21:00)
    for (let h = 7; h <= 21; h++) {
        if (!blockedHours.has(h)) {
            const opt = document.createElement('option');
            opt.value = `${h}:00`;
            const displayHour = h === 12 ? 12 : h > 12 ? h - 12 : h;
            const ampm = h >= 12 ? 'PM' : 'AM';
            opt.textContent = `${displayHour}:00 ${ampm}`;
            select.appendChild(opt);
        }
    }

    if (blocked.find(b => b.type === 'full')) {
        select.innerHTML = '<option value="">Date blocked - full day</option>';
    }
}

function handleBookingSubmit(e) {
    e.preventDefault();

    // Validate Parbhani address for Mehandi/Rangoli
    if (activeService.area === 'parbhani-only') {
        if (!validateParbhaniAddress()) {
            showToast("Please enter a valid Parbhani address");
            return;
        }
    }

    const orderId = `DAH-${Date.now().toString().slice(-6)}`;

    const sizeVariant = activeService.category === 'sketch'
        ? document.getElementById('booking-size-variant').value
        : '';

    const eventDate = activeService.category === 'event' ? document.getElementById('booking-event-date').value : '';
    const startTime = activeService.category === 'event' ? document.getElementById('booking-start-time').value : '';

    const studioPrice = parseInt(document.getElementById('price-studio').textContent.replace(/[₹,]/g, ''));
    const token = parseInt(document.getElementById('price-token').textContent.replace(/[₹,]/g, ''));
    const balance = parseInt(document.getElementById('price-balance').textContent.replace(/[₹,]/g, ''));

    const order = {
        orderId,
        type: 'service',
        customerName: document.getElementById('booking-name').value,
        mobile: document.getElementById('booking-mobile').value,
        address: document.getElementById('booking-address').value,
        city: document.getElementById('booking-city').value,
        pincode: document.getElementById('booking-pincode').value,
        product: activeService.name,
        sizeVariant,
        customSize: '',
        eventDate,
        startTime,
        duration: activeService.category === 'event' ? '3' : '',
        quantity: 1,
        studioPrice,
        token,
        balance,
        status: 'Active',
        timestamp: new Date().toLocaleString()
    };

    state.orders.push(order);
    localStorage.setItem('dah_orders', JSON.stringify(state.orders));

    // Notify admin
    addChatMessage('admin', order.mobile, `New booking: ${order.product} - ₹${order.studioPrice}`);

    document.getElementById('success-order-id').textContent = orderId;
    closeModals();
    openModal('success-modal');
}

// --- PRODUCT ORDER LOGIC ---
let activeProduct = null;
let productOrderStep = 1;

function openProductOrder(productId) {
    if (!state.user) return openModal('auth-modal');

    activeProduct = state.products.find(p => p.id === productId);
    document.getElementById('product-order-title').textContent = `Order ${activeProduct.name}`;
    productOrderStep = 1;

    // Auto-fill user details from saved profile
    const savedProfile = state.savedProfiles[state.user.email?.toLowerCase()];
    const userName = state.user.name || savedProfile?.name || '';
    const userMobile = state.user.mobile || savedProfile?.mobile || '';

    // Product preview
    const imgSrc = state.adminImages[activeProduct.name] || activeProduct.image;
    const fallbackSrc = activeProduct.fallbackImage || "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=500&fit=crop&crop=center";
    document.getElementById('product-order-preview').innerHTML = `<img src="${imgSrc}" alt="${activeProduct.name}" onerror="this.onerror=null; this.src='${fallbackSrc}';">`;

    // Reset quantity
    document.getElementById('product-order-quantity').value = 1;
    updateProductPrice();
    updateDeliveryEstimate();

    // Clear form but keep name/mobile
    document.getElementById('product-order-form').reset();
    document.getElementById('product-order-name').value = userName;
    document.getElementById('product-order-mobile').value = userMobile;
    document.getElementById('product-order-quantity').value = 1;

    history.pushState({ modal: 'product-order', step: 1 }, '', '#product-order');
    openModal('product-order-modal');
    lockBodyScroll(true);
}

function handleProductOrderBack() {
    if (productOrderStep > 1) {
        productOrderStep--;
    } else {
        closeModals();
    }
}

function adjustProductQuantity(delta) {
    const input = document.getElementById('product-order-quantity');
    let qty = parseInt(input.value) + delta;
    if (qty < 1) qty = 1;
    if (qty > 50) qty = 50;
    input.value = qty;
    updateProductPrice();
}

function updateProductPrice() {
    if (!activeProduct) return;
    const qty = parseInt(document.getElementById('product-order-quantity').value) || 1;
    const subtotal = activeProduct.price * qty;

    const deliveryCharge = parseInt(document.getElementById('product-delivery-charge').textContent.replace(/[₹,]/g, '')) || 99;
    const totalPayable = subtotal + deliveryCharge;

    document.getElementById('product-mrp-display').textContent = activeProduct.mrp;
    document.getElementById('product-unit-price').textContent = `₹${activeProduct.price}`;
    document.getElementById('product-qty-display').textContent = qty;
    document.getElementById('product-subtotal').textContent = `₹${subtotal}`;
    document.getElementById('product-total-payable').textContent = `₹${totalPayable}`;
}

function updateDeliveryEstimate() {
    if (!activeProduct) return;

    const addressData = {
        pincode: document.getElementById('product-order-pincode').value,
        city: document.getElementById('product-order-city').value,
        state: document.getElementById('product-order-address').value // using address field for state detection
    };

    const delivery = calculateDeliveryCharge(addressData);

    document.getElementById('delivery-charge-display').textContent = `₹${delivery.charge}`;
    document.getElementById('delivery-zone-display').textContent = delivery.zone;
    document.getElementById('delivery-zone-display').className = `delivery-zone ${delivery.badge}`;
    document.getElementById('product-delivery-charge').textContent = `₹${delivery.charge}`;
    document.getElementById('delivery-hint').textContent =
        delivery.zone === 'Parbhani Local' ? 'Local delivery within Parbhani' :
        delivery.zone === 'Maharashtra' ? 'Standard delivery across Maharashtra' :
        delivery.zone === 'Metro / Neighboring State' ? 'Priority delivery to metro/neighboring states' :
        'Standard delivery across India';

    updateProductPrice();
}

function handleProductOrderSubmit(e) {
    e.preventDefault();
    const orderId = `DAH-${Date.now().toString().slice(-6)}`;
    const qty = parseInt(document.getElementById('product-order-quantity').value) || 1;
    const subtotal = activeProduct.price * qty;
    const deliveryCharge = parseInt(document.getElementById('product-delivery-charge').textContent.replace(/[₹,]/g, '')) || 99;
    const total = subtotal + deliveryCharge;

    // For products: 100% full payment (no token)
    const token = 0;
    const balance = total;

    const addressData = {
        pincode: document.getElementById('product-order-pincode').value,
        city: document.getElementById('product-order-city').value,
        state: document.getElementById('product-order-address').value
    };
    const delivery = calculateDeliveryCharge(addressData);

    const order = {
        orderId,
        type: 'product',
        customerName: document.getElementById('product-order-name').value,
        mobile: document.getElementById('product-order-mobile').value,
        address: document.getElementById('product-order-address').value,
        city: document.getElementById('product-order-city').value,
        pincode: document.getElementById('product-order-pincode').value,
        state: delivery.zone,
        deliveryCharge: delivery.charge,
        note: document.getElementById('product-order-note').value,
        product: activeProduct.name,
        sizeVariant: '',
        customSize: '',
        eventDate: '',
        startTime: '',
        duration: '',
        quantity: qty,
        studioPrice: total,
        token: token,
        balance: balance,
        status: 'Active',
        timestamp: new Date().toLocaleString()
    };

    state.orders.push(order);
    localStorage.setItem('dah_orders', JSON.stringify(state.orders));

    // Notify admin
    addChatMessage('admin', order.mobile, `New product order: ${order.product} x${qty} - ₹${total} (Delivery: ₹${delivery.charge})`);

    document.getElementById('success-order-id').textContent = orderId;
    closeModals();
    openModal('success-modal');
}

function whatsappHandoff() {
    const orderId = document.getElementById('success-order-id').textContent;
    const order = state.orders.find(o => o.orderId === orderId);
    if (!order) return;

    let text = `Hi Divya, I've just ${order.type === 'product' ? 'ordered' : 'booked'} ${order.product} (Order: ${orderId}).\n\n`;
    text += `Name: ${order.customerName}\n`;
    text += `Mobile: ${order.mobile}\n`;
    text += `Address: ${order.address}, ${order.city} - ${order.pincode}\n`;
    if (order.state) text += `Region: ${order.state}\n`;
    if (order.deliveryCharge) text += `Delivery Charge: ₹${order.deliveryCharge}\n`;
    if (order.note) text += `Gift Note: ${order.note}\n`;
    if (order.sizeVariant) text += `Variant: ${order.sizeVariant}\n`;
    if (order.eventDate) text += `Event: ${order.eventDate} at ${order.startTime} for ${order.duration}hrs\n`;
    if (order.quantity > 1) text += `Quantity: ${order.quantity}\n`;
    text += `Total: ₹${order.studioPrice}`;
    if (order.token > 0) text += ` | Token: ₹${order.token} | Balance: ₹${order.balance}`;
    text += `\n\nPlease confirm my ${order.type === 'product' ? 'delivery' : 'slot'}`;

    window.open(`https://wa.me/919307952219?text=${encodeURIComponent(text)}`, '_blank');
}

// --- REVIEWS ---
function renderReviews() {
    const grid = document.getElementById('reviews-grid');
    grid.innerHTML = state.reviews.map(r => `
        <div class="review-card">
            <div class="review-header">
                <div class="review-rating">${Array(r.rating).fill('<i class="fa-solid fa-star"></i>').join('')}</div>
                <span class="review-service">${r.service}</span>
            </div>
            <p>"${r.text}"</p>
            <div class="review-meta">
                <div class="review-author"><strong>${r.name}</strong><span>${r.location}</span></div>
            </div>
        </div>
    `).join('');
}

// --- ORDERS MODAL ---
function openOrdersModal() {
    const userOrders = state.user ? state.orders.filter(o => o.mobile === state.user.mobile) : [];
    const container = document.getElementById('orders-list');

    if (userOrders.length === 0) {
        container.innerHTML = '<p style="text-align:center; color:var(--muted-gold); padding:40px;">No orders yet. <a href="#services" style="color:var(--brushed-gold);" onclick="closeModals()">Book your first service</a></p>';
    } else {
        container.innerHTML = userOrders.slice().reverse().map(o => `
            <div class="order-card">
                <div class="order-header">
                    <span class="order-id">${o.orderId}</span>
                    <span class="order-status">${o.status}</span>
                </div>
                <div class="order-summary">
                    <p><strong>${o.product}</strong> ${o.sizeVariant ? '• ' + o.sizeVariant : ''}</p>
                    <p>₹${o.studioPrice} ${o.token > 0 ? `(Token: ₹${o.token}, Balance: ₹${o.balance})` : `(Full Payment)`} ${o.deliveryCharge ? `+ Delivery: ₹${o.deliveryCharge}` : ''}</p>
                    <p style="font-size:0.8rem; color:var(--muted-gold);">${o.timestamp}</p>
                    ${o.eventDate ? `<p>Event: ${o.eventDate} ${o.startTime || ''} for ${o.duration || ''}hrs</p>` : ''}
                    ${o.note ? `<p style="font-style:italic;">"${o.note}"</p>` : ''}
                </div>
            </div>
        `).join('');
    }
    openModal('orders-modal');
    lockBodyScroll(true);
    history.pushState({ modal: 'orders' }, '', '#orders');
}

// --- CHAT MODAL ---
function openChatModal() {
    if (!state.user) return openModal('auth-modal');
    openModal('chat-modal');
    renderChatMessages();
    lockBodyScroll(true);
    history.pushState({ modal: 'chat' }, '', '#chat');
}

function renderChatMessages() {
    const container = document.getElementById('chat-messages');
    const key = state.user.mobile;
    const messages = state.chats[key] || [];

    container.innerHTML = messages.map(m => `
        <div class="chat-message ${m.from}">
            <div>${m.text}</div>
            <div class="meta">${m.time} • ${m.from === 'client' ? 'You' : 'Studio'}</div>
        </div>
    `).join('');
    container.scrollTop = container.scrollHeight;
}

function sendChatMessage() {
    const input = document.getElementById('chat-input');
    const text = input.value.trim();
    if (!text || !state.user) return;

    const key = state.user.mobile;
    if (!state.chats[key]) state.chats[key] = [];

    const msg = { from: 'client', text, time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) };
    state.chats[key].push(msg);
    localStorage.setItem('dah_chats', JSON.stringify(state.chats));

    input.value = '';
    renderChatMessages();
}

function addChatMessage(from, mobile, text) {
    if (!state.chats[mobile]) state.chats[mobile] = [];
    state.chats[mobile].push({ from, text, time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) });
    localStorage.setItem('dah_chats', JSON.stringify(state.chats));
}

// --- ADMIN PANEL ---
function openAdminPanel() {
    if (!state.user || !state.user.isAdmin) return;
    renderAdminPricing();
    renderAdminProductPricing();
    renderAdminBlocks();
    renderAdminBookings();
    renderAdminChatList();
    openModal('admin-modal');
    lockBodyScroll(true);
    history.pushState({ modal: 'admin' }, '', '#admin');
}

function switchAdminTab(e) {
    document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
    e.target.classList.add('active');
    document.querySelectorAll('.admin-tab-pane').forEach(p => p.classList.add('hidden'));
    document.getElementById(`admin-${e.target.dataset.adminTab}-tab`).classList.remove('hidden');

    const tab = e.target.dataset.adminTab;
    if (tab === 'pricing') {
        renderAdminPricing();
        renderAdminProductPricing();
    }
    if (tab === 'holidays') renderAdminBlocks();
    if (tab === 'bookings') renderAdminBookings();
    if (tab === 'chat') renderAdminChatList();
}

// Admin Pricing - Services
function renderAdminPricing() {
    const container = document.getElementById('pricing-table');
    const coreServices = ['Pencil Sketch', 'Blood Sketch', 'Mehandi Design', 'Rangoli Art'];
    container.innerHTML = `
        <table class="pricing-table">
            <thead>
                <tr>
                    <th>Photo</th>
                    <th>Service</th>
                    <th>A4 / A3 Price</th>
                    <th>A4 / A3 MRP</th>
                    <th>A4 / A3 Token (40%)</th>
                    <th>Rate/sq.in</th>
                    <th>Photo</th>
                </tr>
            </thead>
            <tbody>
                ${state.services.map(s => {
                    const adminImg = state.adminImages[s.name];
                    const isExternalUrl = adminImg && (adminImg.startsWith('http://') || adminImg.startsWith('https://'));
                    const customImg = (coreServices.includes(s.name) && isExternalUrl) ? s.image : (adminImg || s.image);
                    return `
                    <tr data-product="${s.name}">
                        <td><img src="${customImg}" alt="${s.name}" style="width:60px;height:75px;object-fit:cover;border-radius:8px;"></td>
                        <td>${s.name}</td>
                        <td><input type="number" value="${s.a4price}" data-field="a4price" data-product="${s.name}"> / <input type="number" value="${s.a3price}" data-field="a3price" data-product="${s.name}"></td>
                        <td><input type="number" value="${s.a4mrp}" data-field="a4mrp" data-product="${s.name}"> / <input type="number" value="${s.a3mrp}" data-field="a3mrp" data-product="${s.name}"></td>
                        <td><input type="number" value="${s.a4token}" data-field="a4token" data-product="${s.name}"> / <input type="number" value="${s.a3token}" data-field="a3token" data-product="${s.name}"></td>
                        <td><input type="number" value="${s.baseRate}" data-field="rate" data-product="${s.name}"></td>
                        <td><button class="btn btn-sm btn-outline" onclick="triggerImageUpload('${s.name}')" type="button">Change Photo</button></td>
                    </tr>
                    `;
                }).join('')}
            </tbody>
        </table>
    `;
}

// Admin Pricing - Products
function renderAdminProductPricing() {
    const container = document.getElementById('product-pricing-table');
    container.innerHTML = `
        <table class="pricing-table">
            <thead>
                <tr>
                    <th>Photo</th>
                    <th>Product</th>
                    <th>Price (ends in .49/.99)</th>
                    <th>MRP</th>
                    <th>Token</th>
                    <th>Photo</th>
                </tr>
            </thead>
            <tbody>
                ${state.products.map(p => {
                    const customImg = state.adminImages[p.name] || p.image;
                    return `
                    <tr data-product="${p.name}">
                        <td><img src="${customImg}" alt="${p.name}" style="width:60px;height:75px;object-fit:cover;border-radius:8px;"></td>
                        <td>${p.name}</td>
                        <td><input type="number" value="${p.price}" data-field="price" data-product="${p.name}"></td>
                        <td><input type="number" value="${p.mrp}" data-field="mrp" data-product="${p.name}"></td>
                        <td>100% Full Payment</td>
                        <td><button class="btn btn-sm btn-outline" onclick="triggerImageUpload('${p.name}')" type="button">Change Photo</button></td>
                    </tr>
                    `;
                }).join('')}
            </tbody>
        </table>
    `;
}

function handlePricingChange(e) {
    const input = e.target;
    const productName = input.dataset.product;
    const field = input.dataset.field;
    const value = parseInt(input.value);

    const product = state.services.find(p => p.name === productName);
    if (!product) return;

    if (product.category === 'sketch') {
        if (field === 'a4price') product.a4price = value;
        if (field === 'a3price') product.a3price = value;
        if (field === 'a4mrp') product.a4mrp = value;
        if (field === 'a3mrp') product.a3mrp = value;
        if (field === 'a4token') product.a4token = value;
        if (field === 'a3token') product.a3token = value;
        if (field === 'rate') product.baseRate = value;
    }
    showToast(`Updated ${productName} ${field}`);
    renderServices();
    renderAdminPricing();
}

function handleProductPricingChange(e) {
    const input = e.target;
    const productName = input.dataset.product;
    const field = input.dataset.field;
    const value = parseInt(input.value);

    const product = state.products.find(p => p.name === productName);
    if (!product) return;

    // Ensure price ends in .49 or .99
    if (field === 'price') {
        product.price = roundTo49or99(value);
        input.value = product.price; // Update input to show rounded value
    }
    if (field === 'mrp') product.mrp = value;

    showToast(`Updated ${productName} ${field}`);
    renderProducts();
    renderAdminProductPricing();
}

// Admin Image Upload
let currentUploadProduct = null;

function triggerImageUpload(productName) {
    currentUploadProduct = productName;
    const preview = document.getElementById('image-upload-preview');
    preview.innerHTML = '';
    openModal('image-upload-modal');
    lockBodyScroll(true);
}

function handleImageUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(event) {
        const preview = document.getElementById('image-upload-preview');
        preview.innerHTML = `<img src="${event.target.result}" alt="Preview">`;
    };
    reader.readAsDataURL(file);
}

function saveAdminImage() {
    const preview = document.getElementById('image-upload-preview');
    const img = preview.querySelector('img');
    if (!img || !currentUploadProduct) return;

    state.adminImages[currentUploadProduct] = img.src;
    localStorage.setItem('dah_admin_images', JSON.stringify(state.adminImages));

    closeModals();
    renderAdminPricing();
    renderAdminProductPricing();
    renderServices();
    renderProducts();
    showToast(`Photo updated for ${currentUploadProduct}`);
    currentUploadProduct = null;
}

// Admin Blocks
function renderAdminBlocks() {
    const list = document.getElementById('blocks-list');
    list.innerHTML = state.blocks.map((b, i) => `
        <div class="block-item">
            <div class="block-info">
                <span class="block-type">${b.type === 'full' ? 'Full Day Block' : 'Time Block'}</span>
                <span class="block-details">${b.date}${b.type === 'time' ? ` ${b.start}-${b.end}` : ''}</span>
            </div>
            <button class="block-remove" onclick="removeBlock(${i})" type="button">Remove</button>
        </div>
    `).join('');
}

function addFullDayBlock() {
    const date = document.getElementById('holiday-date').value;
    if (!date) return showToast("Select a date");

    state.blocks.push({ type: 'full', date });
    localStorage.setItem('dah_blocks', JSON.stringify(state.blocks));
    renderAdminBlocks();
    showToast("Full day blocked");
}

function addTimeBlock() {
    const date = document.getElementById('timeblock-date').value;
    const start = document.getElementById('timeblock-start').value;
    const end = document.getElementById('timeblock-end').value;
    if (!date || !start || !end) return showToast("Fill all fields");

    state.blocks.push({ type: 'time', date, start, end });
    localStorage.setItem('dah_blocks', JSON.stringify(state.blocks));
    renderAdminBlocks();
    showToast("Time block added");
}

function removeBlock(index) {
    state.blocks.splice(index, 1);
    localStorage.setItem('dah_blocks', JSON.stringify(state.blocks));
    renderAdminBlocks();
    showToast("Block removed");
}

// Admin Booking Status Change Handler
function handleBookingStatusChange(e) {
    const select = e.target;
    if (select.tagName !== 'SELECT') return;
    const row = select.closest('tr');
    const orderId = row.querySelector('td').textContent;
    if (orderId) updateOrderStatus(orderId.trim(), select.value);
}

// Admin Bookings
function renderAdminBookings() {
    const body = document.getElementById('admin-bookings-body');
    body.innerHTML = state.orders.slice().reverse().map(o => `
        <tr>
            <td>${o.orderId}</td>
            <td>${o.customerName}<br><small>${o.mobile}</small></td>
            <td><span style="text-transform:capitalize;color:var(--brushed-gold)">${o.type}</span></td>
            <td>${o.product}</td>
            <td>${o.sizeVariant || ''}</td>
            <td>${o.eventDate || ''} ${o.startTime || ''} ${o.duration || ''}hrs</td>
            <td>₹${o.studioPrice.toLocaleString()}${o.deliveryCharge ? ` + ₹${o.deliveryCharge}` : ''}</td>
            <td>
                <select onchange="updateOrderStatus('${o.orderId}', this.value)">
                    <option value="Active" ${o.status==='Active'?'selected':''}>Active</option>
                    <option value="In Progress" ${o.status==='In Progress'?'selected':''}>In Progress</option>
                    <option value="Completed" ${o.status==='Completed'?'selected':''}>Completed</option>
                    <option value="Cancelled" ${o.status==='Cancelled'?'selected':''}>Cancelled</option>
                </select>
            </td>
            <td><button class="btn btn-sm btn-outline" onclick="whatsappAdminOrder('${o.orderId}')" type="button">WhatsApp</button></td>
        </tr>
    `).join('');
}

function updateOrderStatus(orderId, status) {
    const order = state.orders.find(o => o.orderId === orderId);
    if (order) {
        order.status = status;
        localStorage.setItem('dah_orders', JSON.stringify(state.orders));
        renderAdminBookings();
        addChatMessage('admin', order.mobile, `Your order ${orderId} status: ${status}`);
        showToast(`Order ${orderId} updated to ${status}`);
    }
}

function whatsappAdminOrder(orderId) {
    const order = state.orders.find(o => o.orderId === orderId);
    if (!order) return;

    let text = `Hi ${order.customerName}, your order ${orderId} update:\n`;
    text += `Status: ${order.status}\n`;
    text += `Total: ₹${order.studioPrice}\n`;
    text += `Contact: 9307952219`;
    window.open(`https://wa.me/91${order.mobile}?text=${encodeURIComponent(text)}`, '_blank');
}

// Admin Chat Center
function renderAdminChatList() {
    const list = document.getElementById('admin-chat-list');
    const customers = {};

    Object.entries(state.chats).forEach(([mobile, messages]) => {
        const lastMsg = messages[messages.length - 1];
        const order = state.orders.find(o => o.mobile === mobile);
        customers[mobile] = {
            name: order?.customerName || 'Unknown',
            mobile,
            lastMessage: lastMsg?.text || '',
            lastTime: lastMsg?.time || '',
            unread: messages.filter(m => m.from === 'client').length
        };
    });

    list.innerHTML = Object.entries(customers).map(([mobile, data]) => `
        <div class="admin-chat-item" data-mobile="${mobile}">
            <div class="admin-chat-header">
                <span class="admin-chat-name">${data.name}</span>
                <span class="admin-chat-mobile">${mobile}</span>
            </div>
            <div class="admin-chat-preview">${data.lastMessage}</div>
        </div>
    `).join('');
}

function handleAdminChatClick(e) {
    const item = e.target.closest('.admin-chat-item');
    if (!item) return;

    const mobile = item.dataset.mobile;
    const messages = state.chats[mobile] || [];
    const container = document.getElementById('chat-messages');

    container.innerHTML = messages.map(m => `
        <div class="chat-message ${m.from === 'admin' ? 'admin' : 'client'}">
            <div>${m.text}</div>
            <div class="meta">${m.time} • ${m.from === 'client' ? 'Customer' : 'You (Admin)'}</div>
        </div>
    `).join('');

    container.innerHTML += `
        <div style="margin-top:20px; padding-top:16px; border-top:1px solid var(--card-border);">
            <div style="display:flex; gap:12px;">
                <input type="text" id="admin-reply-input" placeholder="Reply to ${mobile}..." style="flex:1; padding:12px; border:2px solid var(--card-border); border-radius:var(--radius-md); background:var(--obsidian); color:var(--warm-ivory);">
                <button class="btn btn-primary" onclick="sendAdminReply('${mobile}')" type="button"><i class="fa-solid fa-paper-plane"></i></button>
            </div>
        </div>
    `;
    container.scrollTop = container.scrollHeight;
}

function sendAdminReply(mobile) {
    const input = document.getElementById('admin-reply-input');
    const text = input.value.trim();
    if (!text) return;

    if (!state.chats[mobile]) state.chats[mobile] = [];
    state.chats[mobile].push({ from: 'admin', text, time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) });
    localStorage.setItem('dah_chats', JSON.stringify(state.chats));

    input.value = '';
    handleAdminChatClick({target: {closest: () => ({dataset: {mobile}})}});
    showToast("Reply sent");
}

// Admin Notifications
function toggleTargetedCustomer(e) {
    document.getElementById('targeted-customer-group').classList.toggle('hidden', e.target.value !== 'targeted');
}

function sendNotification() {
    const type = document.getElementById('notification-type').value;
    const title = document.getElementById('notification-title').value;
    const message = document.getElementById('notification-message').value;

    if (!title || !message) return showToast("Fill title and message");

    if (type === 'broadcast') {
        showToast(`Broadcast sent: ${title}`);
    } else {
        const mobile = document.getElementById('notification-mobile').value;
        if (mobile.length !== 10) return showToast("Enter valid mobile");
        showToast(`Targeted notification sent to ${mobile}`);
    }

    document.getElementById('notification-title').value = '';
    document.getElementById('notification-message').value = '';
}

// --- MODAL & SCROLL MANAGEMENT ---
const modalStack = [];
let lastScrollY = 0;

function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;

    modalStack.push(id);
    lastScrollY = window.scrollY;

    document.getElementById('overlay').classList.add('active');
    modal.classList.add('active');

    // Lock body scroll
    lockBodyScroll(true);

    // Focus first focusable element
    setTimeout(() => {
        const focusable = modal.querySelector('input, select, textarea, button:not(.modal-close)');
        if (focusable) focusable.focus();
    }, 100);
}

function closeModals() {
    document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
    document.getElementById('overlay').classList.remove('active');
    modalStack.length = 0;
    lockBodyScroll(false);
}

function lockBodyScroll(lock) {
    const html = document.documentElement;
    const body = document.body;

    if (lock) {
        lastScrollY = window.scrollY;
        html.style.overflow = 'hidden';
        html.style.position = 'fixed';
        html.style.width = '100%';
        html.style.top = `-${lastScrollY}px`;
        html.style.overscrollBehavior = 'none';
        body.style.overflow = 'hidden';
        body.style.position = 'fixed';
        body.style.width = '100%';
        body.style.top = `-${lastScrollY}px`;
        body.style.overscrollBehavior = 'none';
        html.classList.add('modal-open');
        body.classList.add('modal-open');
    } else {
        html.style.overflow = '';
        html.style.position = '';
        html.style.width = '';
        html.style.top = '';
        html.style.overscrollBehavior = '';
        body.style.overflow = '';
        body.style.position = '';
        body.style.width = '';
        body.style.top = '';
        body.style.overscrollBehavior = '';
        html.classList.remove('modal-open');
        body.classList.remove('modal-open');
        window.scrollTo(0, lastScrollY);
    }
}

// Browser back button handling
function handlePopState(e) {
    if (modalStack.length > 0) {
        const currentModal = modalStack[modalStack.length - 1];

        // If it's booking or product-order modal, go back a step
        if (currentModal === 'booking-modal' || currentModal === 'product-order-modal') {
            if ((currentModal === 'booking-modal' && bookingStep > 1) ||
                (currentModal === 'product-order-modal' && productOrderStep > 1)) {
                // Go back a step within modal
                e.preventDefault();
                history.pushState(null, '', location.href);
                if (currentModal === 'booking-modal') handleBookingBack();
                else handleProductOrderBack();
                return;
            }
        }

        // Close modal
        e.preventDefault();
        closeModals();
        history.pushState(null, '', location.href);
    }
}

// --- UTILS ---
function showToast(msg) {
    const toast = document.getElementById('toast');
    document.getElementById('toast-msg').textContent = msg;
    toast.classList.remove('hidden');
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

function checkNavbarScroll() {
    window.addEventListener('scroll', () => {
        document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50);
    });
}