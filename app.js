/* ========================================
   ARTIST DIVYA STUDIO - APPLICATION CORE
   ======================================== */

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
            image: "images/service/pencil-sketch.svg",
            fallbackImage: "images/pencil-sketch.svg",
            a4price: 1999, a3price: 2499,
            a4mrp: 2999, a3mrp: 3749,
            a4token: 599, a3token: 799
        },
        {
            id: 's2',
            name: "Blood Sketch",
            category: "sketch",
            baseRate: 18,
            delivery: "5-7 days",
            image: "images/service/blood-sketch.svg",
            fallbackImage: "images/blood-sketch.svg",
            a4price: 1999, a3price: 2499,
            a4mrp: 2999, a3mrp: 3749,
            a4token: 599, a3token: 799
        },
        {
            id: 's3',
            name: "Mehandi Design",
            category: "event",
            basePrice: 2999,
            mrp: 4499,
            token: 999,
            delivery: "On-Site",
            image: "images/service/mehandi-design.svg",
            fallbackImage: "images/mehandi-design.svg",
            variants: ["Bridal Design", "Arabic Design", "Festival Design"]
        },
        {
            id: 's4',
            name: "Rangoli Art",
            category: "event",
            basePrice: 2999,
            mrp: 4499,
            token: 999,
            delivery: "On-Site",
            image: "images/service/rangoli-art.svg",
            fallbackImage: "images/rangoli-art.svg",
            variants: ["Home Celebration", "Wedding Event", "Festival Event"]
        }
    ],

    // Products (Traditional & Handmade Jewellery) - 5 exact pieces from images/product/
    products: [
        {
            id: 'p1',
            name: "Kesar-Moti Vati Saaj Set (Necklace & Earrings)",
            price: 149,
            mrp: 299,
            image: "images/product/Kesar-Moti Vati Saaj Set Necklace Earrings.png",
            delivery: "3-5 days"
        },
        {
            id: 'p2',
            name: "Kesar Moti Saaj Necklace and Earrings",
            price: 149,
            mrp: 299,
            image: "images/product/kesar moti Saaj Nacklace and Earrings.png",
            delivery: "3-5 days"
        },
        {
            id: 'p3',
            name: "Niharika Moti Saaj Set (Necklace and Earrings)",
            price: 149,
            mrp: 299,
            image: "images/product/Niharika Moti Saaj Set Nacklace and Earrings.png",
            delivery: "3-5 days"
        },
        {
            id: 'p4',
            name: "Panchamrit Moti Phool Set (Necklace, Earrings and Ring)",
            price: 149,
            mrp: 299,
            image: "images/product/Panchamrit Moti Phool Set (Necklace, Earrings and Ring).png",
            delivery: "3-5 days"
        },
        {
            id: 'p5',
            name: "Rani-Moti Chinchpeti Set (Earrings and Ring)",
            price: 149,
            mrp: 299,
            image: "images/product/Rani-Moti Chinchpeti Set  Earrings and Ring.png",
            delivery: "3-5 days"
        }
    ],

    gallery: [
        "images/gallery-1.svg", "images/gallery-2.svg", "images/gallery-3.svg", "images/gallery-4.svg",
        "images/gallery-5.svg", "images/gallery-6.svg", "images/gallery-7.svg", "images/gallery-8.svg"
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
    adminImages: JSON.parse(localStorage.getItem('dah_admin_images')) || {}
};

// --- INITIALIZATION ---
function initApp() {
    initUI();
    renderServices();
    renderProducts();
    renderGallery();
    renderReviews();
    checkNavbarScroll();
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
    document.getElementById('back-to-auth').addEventListener('click', () => showAuthStep(1));
    document.getElementById('logout-btn').addEventListener('click', handleLogout);
    document.getElementById('my-orders-btn').addEventListener('click', openOrdersModal);
    document.getElementById('chat-btn').addEventListener('click', openChatModal);

    // Navbar
    updateNavbarUI();

    // Modals
    document.querySelectorAll('.modal-close').forEach(btn => btn.addEventListener('click', closeModals));
    document.getElementById('overlay').addEventListener('click', closeModals);

    // Admin Panel
    document.getElementById('footer-admin-link').addEventListener('click', (e) => { e.preventDefault(); openAdminPanel(); });
    document.getElementById('admin-panel-btn').addEventListener('click', openAdminPanel);
    document.querySelectorAll('.admin-tab').forEach(tab => tab.addEventListener('click', switchAdminTab));

    // Service Booking Form
    document.getElementById('booking-form').addEventListener('submit', handleBookingSubmit);
    document.getElementById('booking-size-variant').addEventListener('change', updateBookingPrice);
    document.getElementById('custom-height').addEventListener('input', updateBookingPrice);
    document.getElementById('custom-width').addEventListener('input', updateBookingPrice);
    document.getElementById('booking-event-date').addEventListener('change', updateTimeSlots);

    // Product Order Form
    document.getElementById('product-order-form').addEventListener('submit', handleProductOrderSubmit);
    document.getElementById('qty-decrease').addEventListener('click', () => adjustProductQuantity(-1));
    document.getElementById('qty-increase').addEventListener('click', () => adjustProductQuantity(1));
    document.getElementById('product-order-quantity').addEventListener('input', updateProductPrice);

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
        document.getElementById('dropdown-user-mobile').textContent = user.mobile;
        if (state.adminMobile.includes(user.mobile)) {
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

function handleSendOtp() {
    const mobile = document.getElementById('auth-mobile').value;
    if (mobile.length !== 10) return showToast("Enter 10-digit mobile number");

    document.getElementById('demo-otp-banner').classList.remove('hidden');
    document.getElementById('demo-otp-code').textContent = "123456";
    document.getElementById('otp-mobile-display').textContent = mobile;

    showAuthStep(2);
    startOtpTimer();
}

function handleVerifyOtp() {
    const mobile = document.getElementById('auth-mobile').value;
    const name = document.getElementById('auth-name').value;
    const otp = Array.from(document.getElementById('otp-inputs').querySelectorAll('input')).map(i => i.value).join('');

    if (otp === "123456") {
        const newUser = { name, mobile };
        state.user = newUser;
        localStorage.setItem('dah_user', JSON.stringify(newUser));
        updateNavbarUI();
        closeModals();
        showToast("Signed In Successfully!");
    } else {
        showToast("Invalid OTP. Try 123456");
    }
}

function handleLogout() {
    state.user = null;
    localStorage.removeItem('dah_user');
    updateNavbarUI();
    document.getElementById('user-dropdown').classList.add('hidden');
    showToast("Logged out");
}

function showAuthStep(step) {
    document.getElementById('auth-step-1').classList.toggle('hidden', step !== 1);
    document.getElementById('auth-step-2').classList.toggle('hidden', step !== 2);
}

function startOtpTimer() {
    let sec = 30;
    const btn = document.getElementById('resend-otp-btn');
    const timer = document.getElementById('resend-timer');
    btn.disabled = true;
    const interval = setInterval(() => {
        sec--;
        timer.textContent = sec;
        if (sec <= 0) { clearInterval(interval); btn.disabled = false; }
    }, 1000);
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
    });
}

// --- RENDER SERVICES ---
function renderServices() {
    const grid = document.getElementById('services-grid');
    grid.innerHTML = state.services.map(s => {
        let pricingHtml = '';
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
        const imgSrc = state.adminImages[s.name] || s.image;
        return `
        <div class="service-card">
            <div class="service-img">
                <img src="${imgSrc}" alt="${s.name}" onerror="this.onerror=null; this.src='${s.fallbackImage}';">
                <span class="service-badge">${s.delivery}</span>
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
        return `
        <div class="product-card" data-product-id="${p.id}">
            <div class="product-img">
                <img src="${imgSrc}" alt="${p.name}" onerror="this.onerror=null; this.src='images/handmade-jewellery.svg';">
                <span class="product-badge">${p.delivery}</span>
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

function openBooking(serviceId) {
    if (!state.user) return openModal('auth-modal');

    activeService = state.services.find(s => s.id === serviceId);
    document.getElementById('booking-title').textContent = `Book ${activeService.name}`;

    // Auto-fill user details
    document.getElementById('booking-name').value = state.user.name || '';
    document.getElementById('booking-mobile').value = state.user.mobile || '';

    // UI setup
    const sizeSelect = document.getElementById('booking-size-variant');
    if (activeService.variants) {
        sizeSelect.innerHTML = activeService.variants.map(v => `<option value="${v}">${v}</option>`).join('');
    } else {
        sizeSelect.innerHTML = '<option value="A4">A4 Size (210×297mm)</option><option value="A3">A3 Size (297×420mm)</option><option value="custom">Custom Size</option>';
    }

    document.getElementById('custom-size-group').classList.toggle('hidden', activeService.category !== 'sketch');
    document.getElementById('size-variant-group').classList.toggle('hidden', activeService.category === 'sketch');
    document.getElementById('event-datetime-group').classList.toggle('hidden', activeService.category !== 'event');

    // Set min date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    document.getElementById('booking-event-date').min = tomorrow.toISOString().split('T')[0];
    document.getElementById('booking-event-date').value = tomorrow.toISOString().split('T')[0];

    updateTimeSlots();
    updateBookingPrice();
    openModal('booking-modal');
}

function updateBookingPrice() {
    if (!activeService) return;

    let mrp = 0, studio = 0, token = 0;

    if (activeService.category === 'sketch') {
        const sizeVariant = document.getElementById('booking-size-variant').value;
        if (sizeVariant === 'custom') {
            const h = parseFloat(document.getElementById('custom-height').value) || 0;
            const w = parseFloat(document.getElementById('custom-width').value) || 0;
            const sqIn = h * w;
            // Price = sqIn * ₹18, rounded to nearest .99
            const rawPrice = sqIn * activeService.baseRate;
            studio = Math.round(rawPrice / 100) * 100 - 1; // Round to .99
            if (studio < 0) studio = Math.ceil(rawPrice); // fallback for very small sizes
            mrp = Math.round(studio * 1.5);
            token = Math.round(studio * 0.33);
        } else if (sizeVariant === 'A4') {
            studio = activeService.a4price; mrp = activeService.a4mrp; token = activeService.a4token;
        } else if (sizeVariant === 'A3') {
            studio = activeService.a3price; mrp = activeService.a3mrp; token = activeService.a3token;
        }
    } else {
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

    for (let h = 7; h <= 21; h++) {
        if (!blockedHours.has(h)) {
            const opt = document.createElement('option');
            opt.value = `${h}:00`;
            opt.textContent = `${h}:00 ${h < 12 ? 'AM' : h === 12 ? 'PM' : (h-12) + ' PM'}`;
            select.appendChild(opt);
        }
    }

    if (blocked.find(b => b.type === 'full')) {
        select.innerHTML = '<option value="">Date blocked - full day</option>';
    }
}

function handleBookingSubmit(e) {
    e.preventDefault();
    const orderId = `DAH-${Date.now().toString().slice(-6)}`;

    const sizeVariant = activeService.category === 'sketch'
        ? document.getElementById('booking-size-variant').value
        : (activeService.variants ? document.getElementById('booking-size-variant').value : '');

    const customSize = activeService.category === 'sketch' && sizeVariant === 'custom'
        ? `${document.getElementById('custom-height').value}" × ${document.getElementById('custom-width').value}"`
        : '';

    const eventDate = activeService.category === 'event' ? document.getElementById('booking-event-date').value : '';
    const startTime = activeService.category === 'event' ? document.getElementById('booking-start-time').value : '';
    const duration = activeService.category === 'event' ? document.getElementById('booking-duration').value : '';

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
        customSize,
        eventDate,
        startTime,
        duration,
        quantity: 1,
        studioPrice: parseInt(document.getElementById('price-studio').textContent.replace(/[₹,]/g, '')),
        token: parseInt(document.getElementById('price-token').textContent.replace(/[₹,]/g, '')),
        balance: parseInt(document.getElementById('price-balance').textContent.replace(/[₹,]/g, '')),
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

function openProductOrder(productId) {
    if (!state.user) return openModal('auth-modal');

    activeProduct = state.products.find(p => p.id === productId);
    document.getElementById('product-order-title').textContent = `Order ${activeProduct.name}`;

    // Auto-fill user details
    document.getElementById('product-order-name').value = state.user.name || '';
    document.getElementById('product-order-mobile').value = state.user.mobile || '';

    // Product preview
    const imgSrc = state.adminImages[activeProduct.name] || activeProduct.image;
    document.getElementById('product-order-preview').innerHTML = `<img src="${imgSrc}" alt="${activeProduct.name}" onerror="this.onerror=null; this.src='images/handmade-jewellery.svg';">`;

    // Reset quantity
    document.getElementById('product-order-quantity').value = 1;
    updateProductPrice();

    openModal('product-order-modal');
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
    const total = activeProduct.price * qty;

    document.getElementById('product-mrp-display').textContent = activeProduct.mrp;
    document.getElementById('product-unit-price').textContent = `₹${activeProduct.price}`;
    document.getElementById('product-qty-display').textContent = qty;
    document.getElementById('product-total-price').textContent = `₹${total}`;
}

function handleProductOrderSubmit(e) {
    e.preventDefault();
    const orderId = `DAH-${Date.now().toString().slice(-6)}`;
    const qty = parseInt(document.getElementById('product-order-quantity').value) || 1;
    const total = activeProduct.price * qty;
    const token = Math.round(total * 0.33);
    const balance = total - token;

    const order = {
        orderId,
        type: 'product',
        customerName: document.getElementById('product-order-name').value,
        mobile: document.getElementById('product-order-mobile').value,
        address: document.getElementById('product-order-address').value,
        city: document.getElementById('product-order-city').value,
        pincode: document.getElementById('product-order-pincode').value,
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
    addChatMessage('admin', order.mobile, `New product order: ${order.product} x${qty} - ₹${total}`);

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
    if (order.note) text += `Gift Note: ${order.note}\n`;
    if (order.sizeVariant) text += `Variant: ${order.sizeVariant}\n`;
    if (order.customSize) text += `Custom Size: ${order.customSize}\n`;
    if (order.eventDate) text += `Event: ${order.eventDate} at ${order.startTime} for ${order.duration}hrs\n`;
    if (order.quantity > 1) text += `Quantity: ${order.quantity}\n`;
    text += `Total: ₹${order.studioPrice} | Token: ₹${order.token} | Balance: ₹${order.balance}\n\n`;
    text += `Please confirm my ${order.type === 'product' ? 'delivery' : 'slot'} and I'll share reference photos!`;

    window.open(`https://wa.me/919307952219?text=${encodeURIComponent(text)}`, '_blank');
}

// --- GALLERY ---
function renderGallery() {
    const grid = document.getElementById('gallery-grid');
    grid.innerHTML = state.gallery.map(img => `
        <div class="gallery-item" onclick="openLightbox('${img}')">
            <div class="gallery-img">
                <img src="${img}" alt="Portfolio piece">
                <div class="gallery-overlay">
                    <div class="gallery-info">
                        <h4>Studio Work</h4>
                        <p>Tap to view</p>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function openLightbox(imgSrc) {
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content lightbox-content">
            <button class="close-btn modal-close"><i class="fa-solid fa-xmark"></i></button>
            <img src="${imgSrc}" alt="Full view" style="max-width:100%; max-height:80vh; border-radius:var(--radius-lg);">
        </div>
    `;
    document.body.appendChild(modal);
    modal.querySelector('.modal-close').addEventListener('click', () => modal.remove());
    modal.addEventListener('click', (e) => { if(e.target === modal) modal.remove(); });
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
                    <p><strong>${o.product}</strong> ${o.sizeVariant ? '• ' + o.sizeVariant : ''} ${o.customSize ? '• ' + o.customSize : ''}</p>
                    <p>₹${o.studioPrice} (Token: ₹${o.token}, Balance: ₹${o.balance})</p>
                    <p style="font-size:0.8rem; color:var(--muted-gold);">${o.timestamp}</p>
                    ${o.eventDate ? `<p>Event: ${o.eventDate} ${o.startTime || ''} for ${o.duration || ''}hrs</p>` : ''}
                    ${o.note ? `<p style="font-style:italic;">"${o.note}"</p>` : ''}
                </div>
            </div>
        `).join('');
    }
    openModal('orders-modal');
}

// --- CHAT MODAL ---
function openChatModal() {
    if (!state.user) return openModal('auth-modal');
    openModal('chat-modal');
    renderChatMessages();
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
    if (!state.user || !state.adminMobile.includes(state.user.mobile)) return;
    renderAdminPricing();
    renderAdminBlocks();
    renderAdminBookings();
    renderAdminChatList();
    openModal('admin-modal');
}

function switchAdminTab(e) {
    document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
    e.target.classList.add('active');
    document.querySelectorAll('.admin-tab-pane').forEach(p => p.classList.add('hidden'));
    document.getElementById(`admin-${e.target.dataset.adminTab}-tab`).classList.remove('hidden');

    // Refresh data when switching tabs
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
    container.innerHTML = state.services.map(s => {
        const customImg = state.adminImages[s.name] || s.image;
        return `
            <tr data-product="${s.name}">
                <td><img src="${customImg}" alt="${s.name}" style="width:60px;height:75px;object-fit:cover;border-radius:8px;"></td>
                <td>${s.name}</td>
                <td><input type="number" value="${s.a4price}" data-field="a4price" data-product="${s.name}"> / <input type="number" value="${s.a3price}" data-field="a3price" data-product="${s.name}"></td>
                <td><input type="number" value="${s.a4mrp}" data-field="a4mrp" data-product="${s.name}"> / <input type="number" value="${s.a3mrp}" data-field="a3mrp" data-product="${s.name}"></td>
                <td><input type="number" value="${s.a4token}" data-field="a4token" data-product="${s.name}"> / <input type="number" value="${s.a3token}" data-field="a3token" data-product="${s.name}"></td>
                <td><input type="number" value="${s.baseRate}" data-field="rate" data-product="${s.name}"></td>
                <td><button class="btn btn-sm btn-outline" onclick="triggerImageUpload('${s.name}')">Change Photo</button></td>
            </tr>
        `;
    }).join('');
}

// Admin Pricing - Products
function renderAdminProductPricing() {
    const container = document.getElementById('product-pricing-table');
    container.innerHTML = state.products.map(p => {
        const customImg = state.adminImages[p.name] || p.image;
        return `
            <tr data-product="${p.name}">
                <td><img src="${customImg}" alt="${p.name}" style="width:60px;height:75px;object-fit:cover;border-radius:8px;"></td>
                <td>${p.name}</td>
                <td><input type="number" value="${p.price}" data-field="price" data-product="${p.name}"></td>
                <td><input type="number" value="${p.mrp}" data-field="mrp" data-product="${p.name}"></td>
                <td>-</td>
                <td><button class="btn btn-sm btn-outline" onclick="triggerImageUpload('${p.name}')">Change Photo</button></td>
            </tr>
        `;
    }).join('');
}

// Call renderAdminProductPricing when admin pricing tab is shown
// We'll override switchAdminTab to also call this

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

    if (field === 'price') product.price = value;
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
            <button class="block-remove" onclick="removeBlock(${i})">Remove</button>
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
            <td>${o.sizeVariant || ''} ${o.customSize || ''}</td>
            <td>${o.eventDate || ''} ${o.startTime || ''} ${o.duration || ''}hrs</td>
            <td>₹${o.studioPrice.toLocaleString()}</td>
            <td>
                <select onchange="updateOrderStatus('${o.orderId}', this.value)">
                    <option value="Active" ${o.status==='Active'?'selected':''}>Active</option>
                    <option value="In Progress" ${o.status==='In Progress'?'selected':''}>In Progress</option>
                    <option value="Completed" ${o.status==='Completed'?'selected':''}>Completed</option>
                    <option value="Cancelled" ${o.status==='Cancelled'?'selected':''}>Cancelled</option>
                </select>
            </td>
            <td><button class="btn btn-sm btn-outline" onclick="whatsappAdminOrder('${o.orderId}')">WhatsApp</button></td>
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

    // Group chats by mobile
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

    // Admin view - show all messages with reply capability
    container.innerHTML = messages.map(m => `
        <div class="chat-message ${m.from === 'admin' ? 'admin' : 'client'}">
            <div>${m.text}</div>
            <div class="meta">${m.time} • ${m.from === 'client' ? 'Customer' : 'You (Admin)'}</div>
        </div>
    `).join('');

    // Add admin reply input
    container.innerHTML += `
        <div style="margin-top:20px; padding-top:16px; border-top:1px solid var(--card-border);">
            <div style="display:flex; gap:12px;">
                <input type="text" id="admin-reply-input" placeholder="Reply to ${mobile}..." style="flex:1;">
                <button class="btn btn-primary" onclick="sendAdminReply('${mobile}')"><i class="fa-solid fa-paper-plane"></i></button>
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
        // Show to all users
        showToast(`Broadcast sent: ${title}`);
    } else {
        const mobile = document.getElementById('notification-mobile').value;
        if (mobile.length !== 10) return showToast("Enter valid mobile");
        showToast(`Targeted notification sent to ${mobile}`);
    }

    document.getElementById('notification-title').value = '';
    document.getElementById('notification-message').value = '';
}

// --- UTILS ---
function openModal(id) {
    document.getElementById('overlay').classList.add('active');
    document.getElementById(id).classList.add('active');
}

function closeModals() {
    document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
    document.getElementById('overlay').classList.remove('active');
}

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