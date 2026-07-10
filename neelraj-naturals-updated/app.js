/* ==========================================================================
   NEELRAJ NATURALS - INTERACTIVE APP LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- Cart State ---
    let cart = JSON.parse(localStorage.getItem('nr_cart')) || [];
    let appliedDiscountPercent = parseFloat(localStorage.getItem('nr_discount')) || 0;
    let appliedPromoCode = localStorage.getItem('nr_promo') || '';

    // --- DOM Elements ---
    const header = document.querySelector('.main-header');
    
    // Mobile Navigation
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mobileNavPanel = document.getElementById('mobile-nav-panel');
    const mobileNavCloseBtn = document.getElementById('mobile-nav-close-btn');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    // Cart Drawer
    const cartToggleBtn = document.getElementById('cart-toggle-btn');
    const cartCloseBtn = document.getElementById('cart-close-btn');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartDrawerPanel = document.getElementById('cart-drawer-panel');
    const cartItemsList = document.getElementById('cart-items-list');
    const emptyCartMsg = document.getElementById('empty-cart-msg');
    const cartSummaryFooter = document.getElementById('cart-summary-footer');
    const cartBadgeCount = document.getElementById('cart-badge-count');
    const cartSubtotal = document.getElementById('cart-subtotal');
    const cartDiscount = document.getElementById('cart-discount');
    const discountRow = document.getElementById('discount-row');
    const cartGrandTotal = document.getElementById('cart-grand-total');
    
    // Promo Code
    const promoCodeInput = document.getElementById('promo-code-input');
    const applyPromoBtn = document.getElementById('apply-promo-btn');
    const promoMsg = document.getElementById('promo-msg');
    const startShoppingBtn = document.getElementById('start-shopping-btn');

    // Product Showcase Options & Tabs
    const optionBtns = document.querySelectorAll('.option-btn');
    const tabLinks = document.querySelectorAll('.tab-link');
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');

    // Checkout Modal
    const proceedCheckoutBtn = document.getElementById('proceed-checkout-btn');
    const checkoutModalOverlay = document.getElementById('checkout-modal-overlay');
    const checkoutCloseBtn = document.getElementById('checkout-close-btn');
    const checkoutBillingForm = document.getElementById('checkout-billing-form');
    const checkoutSummaryList = document.getElementById('checkout-summary-list');
    const summarySubtotal = document.getElementById('summary-subtotal');
    const summaryDiscountRow = document.getElementById('summary-discount-row');
    const summaryDiscount = document.getElementById('summary-discount');
    const summaryGrandTotal = document.getElementById('summary-grand-total');
    const cardNumInput = document.getElementById('checkout-card-num');
    const cardExpiryInput = document.getElementById('checkout-card-expiry');

    // Success Modal
    const successModalOverlay = document.getElementById('success-modal-overlay');
    const successCloseBtn = document.getElementById('success-close-btn');
    const successOrderId = document.getElementById('success-order-id');
    const confettiHolder = document.getElementById('confetti-holder');

    // Skincare Quiz
    const startQuizBtn = document.getElementById('start-quiz-btn');
    const restartQuizBtn = document.getElementById('restart-quiz-btn');
    const quizIntroStep = document.getElementById('quiz-intro-step');
    const quizQuestionStep = document.getElementById('quiz-question-step');
    const quizResultStep = document.getElementById('quiz-result-step');
    const quizQuestionTitle = document.getElementById('quiz-question-title');
    const quizOptionsContainer = document.getElementById('quiz-options-container');
    const quizProgressFill = document.getElementById('quiz-progress-fill');
    const recommendedProductName = document.getElementById('recommended-product-name');
    const recommendedProductImg = document.getElementById('recommended-product-img');
    const recommendedProductDesc = document.getElementById('recommended-product-desc');
    const quizAddToCartBtn = document.getElementById('quiz-add-to-cart-btn');

    // Reviews Form & Container
    const addReviewForm = document.getElementById('add-review-form');
    const reviewsContainer = document.getElementById('reviews-container');

    // Newsletter Form
    const newsletterForm = document.getElementById('newsletter-form');
    const newsletterMsg = document.getElementById('newsletter-msg');


    /* ==========================================================================
       1. HEADER SCROLL & MOBILE MENU LOGIC
       ========================================================================== */
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.backgroundColor = 'rgba(5, 5, 5, 0.96)';
            header.style.height = '75px';
        } else {
            header.style.backgroundColor = 'rgba(5, 5, 5, 0.85)';
            header.style.height = '90px';
        }
    });

    // Toggle Mobile Nav Drawer
    mobileMenuToggle.addEventListener('click', () => {
        mobileNavPanel.classList.add('active');
    });

    mobileNavCloseBtn.addEventListener('click', () => {
        mobileNavPanel.classList.remove('active');
    });

    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileNavPanel.classList.remove('active');
        });
    });


    /* ==========================================================================
       2. TABS & PRODUCT CONFIGURATION SELECTORS
       ========================================================================== */
    // Product Detail Tabs Switcher
    tabLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const tabsContainer = e.target.closest('.product-details-tabs');
            const targetPaneId = e.target.getAttribute('data-tab');
            
            // Deactivate all headers in this tabs group
            tabsContainer.querySelectorAll('.tab-link').forEach(btn => btn.classList.remove('active'));
            // Deactivate all panes in this tabs group
            tabsContainer.querySelectorAll('.tab-pane').forEach(pane => pane.classList.remove('active'));
            
            // Activate current
            e.target.classList.add('active');
            tabsContainer.querySelector(`#${targetPaneId}`).classList.add('active');
        });
    });

    // Size / Weight Selection Updates Pricing
    optionBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const product = e.target.getAttribute('data-product');
            const price = parseInt(e.target.getAttribute('data-price'));
            const size = e.target.getAttribute('data-size');
            const parent = e.target.closest('.product-info-column');
            
            // Deactivate other sibling buttons
            parent.querySelectorAll(`.option-btn[data-product="${product}"]`).forEach(b => b.classList.remove('active'));
            // Activate current button
            e.target.classList.add('active');

            // Update displayed price
            const priceEl = parent.querySelector(`#${product}-price`);
            if (priceEl) {
                priceEl.textContent = `₹${price}`;
            }

            // Update associated "Add to Cart" button attributes
            const atcBtn = parent.querySelector('.add-to-cart-btn');
            if (atcBtn) {
                atcBtn.setAttribute('data-price', price);
                atcBtn.setAttribute('data-size', size);
                // Dynamically update unique cart item ID
                const baseId = product === 'mist' ? 'glow-mist' : 'tan-pack';
                atcBtn.setAttribute('data-id', `${baseId}-${size.replace(/\s+/g, '').toLowerCase()}`);
            }
        });
    });


    /* ==========================================================================
       3. SHOPPING CART RENDER & DRAWER FUNCTIONS
       ========================================================================== */
    // Open/Close Cart
    function openCartDrawer() {
        cartDrawerPanel.classList.add('active');
        cartOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Lock background scroll
    }

    function closeCartDrawer() {
        cartDrawerPanel.classList.remove('active');
        cartOverlay.classList.remove('active');
        document.body.style.overflow = 'auto'; // Unlock background scroll
    }

    cartToggleBtn.addEventListener('click', openCartDrawer);
    cartCloseBtn.addEventListener('click', closeCartDrawer);
    cartOverlay.addEventListener('click', closeCartDrawer);
    if (startShoppingBtn) {
        startShoppingBtn.addEventListener('click', (e) => {
            e.preventDefault();
            closeCartDrawer();
            document.querySelector('#collection').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Save Cart State
    function saveCartState() {
        localStorage.setItem('nr_cart', JSON.stringify(cart));
        localStorage.setItem('nr_discount', appliedDiscountPercent.toString());
        localStorage.setItem('nr_promo', appliedPromoCode);
        updateCartUI();
    }

    // Add To Cart Core Action
    function addToCart(id, name, price, size, img) {
        const existingItem = cart.find(item => item.id === id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id: id,
                name: name,
                price: parseFloat(price),
                size: size,
                img: img,
                quantity: 1
            });
        }
        saveCartState();
        openCartDrawer();
    }

    // Attach Add to Cart Button Handlers
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = btn.getAttribute('data-id');
            const name = btn.getAttribute('data-name');
            const price = btn.getAttribute('data-price');
            const size = btn.getAttribute('data-size');
            const img = btn.getAttribute('data-img');
            addToCart(id, name, price, size, img);
        });
    });

    // Remove Item from Cart
    function removeFromCart(id) {
        cart = cart.filter(item => item.id !== id);
        saveCartState();
    }

    // Change Cart Item Quantity
    function changeQuantity(id, delta) {
        const item = cart.find(item => item.id === id);
        if (item) {
            item.quantity += delta;
            if (item.quantity <= 0) {
                removeFromCart(id);
            } else {
                saveCartState();
            }
        }
    }

    // Render & Recalculate Cart UI
    function updateCartUI() {
        // Update Badge Count
        const totalItemsCount = cart.reduce((total, item) => total + item.quantity, 0);
        cartBadgeCount.textContent = totalItemsCount;

        // Clean lists
        const existingRenderedItems = cartItemsList.querySelectorAll('.cart-item');
        existingRenderedItems.forEach(item => item.remove());

        if (cart.length === 0) {
            emptyCartMsg.classList.remove('hidden');
            cartSummaryFooter.classList.add('hidden');
        } else {
            emptyCartMsg.classList.add('hidden');
            cartSummaryFooter.classList.remove('hidden');

            // Render Items
            cart.forEach(item => {
                const itemDiv = document.createElement('div');
                itemDiv.className = 'cart-item';
                itemDiv.innerHTML = `
                    <img src="${item.img}" alt="${item.name}" class="cart-item-img">
                    <div class="cart-item-details">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-size">Size: ${item.size}</div>
                        <div class="cart-item-price">₹${item.price}</div>
                        <div class="cart-item-controls">
                            <div class="quantity-selector">
                                <button class="qty-btn dec-qty" data-id="${item.id}">-</button>
                                <span class="qty-val">${item.quantity}</span>
                                <button class="qty-btn inc-qty" data-id="${item.id}">+</button>
                            </div>
                            <button class="cart-item-remove remove-item-btn" data-id="${item.id}">Remove</button>
                        </div>
                    </div>
                `;
                
                // Add event listeners to quantities and removals inside this item
                itemDiv.querySelector('.dec-qty').addEventListener('click', () => changeQuantity(item.id, -1));
                itemDiv.querySelector('.inc-qty').addEventListener('click', () => changeQuantity(item.id, 1));
                itemDiv.querySelector('.remove-item-btn').addEventListener('click', () => removeFromCart(item.id));

                cartItemsList.appendChild(itemDiv);
            });

            // Calculate pricing
            const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
            const discount = subtotal * appliedDiscountPercent;
            const grandTotal = subtotal - discount;

            // Render prices
            cartSubtotal.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
            if (discount > 0) {
                discountRow.classList.remove('hidden');
                cartDiscount.textContent = `-₹${Math.round(discount).toLocaleString('en-IN')}`;
            } else {
                discountRow.classList.add('hidden');
            }
            cartGrandTotal.textContent = `₹${Math.round(grandTotal).toLocaleString('en-IN')}`;
            
            // Preserve coupon field content if pre-applied
            if (appliedPromoCode && promoCodeInput.value === '') {
                promoCodeInput.value = appliedPromoCode;
            }
        }
    }

    // Promo Code Application
    applyPromoBtn.addEventListener('click', () => {
        const enteredCode = promoCodeInput.value.trim().toUpperCase();
        
        if (enteredCode === 'GOLDEN15') {
            appliedDiscountPercent = 0.15;
            appliedPromoCode = 'GOLDEN15';
            promoMsg.textContent = '15% Gold promo code applied successfully!';
            promoMsg.className = 'promo-feedback-msg success';
            saveCartState();
        } else if (enteredCode === '') {
            appliedDiscountPercent = 0;
            appliedPromoCode = '';
            promoMsg.textContent = '';
            promoMsg.className = 'promo-feedback-msg';
            saveCartState();
        } else {
            promoMsg.textContent = 'Invalid code. Try using "GOLDEN15" for 15% off.';
            promoMsg.className = 'promo-feedback-msg error';
        }
    });

    // Load initial cart UI
    updateCartUI();


    /* ==========================================================================
       4. SECURE CHECKOUT FLOW & VALIDATIONS
       ========================================================================== */
    // Open/Close Checkout Modal
    function openCheckoutModal() {
        if (cart.length === 0) return;
        closeCartDrawer();
        
        // Render Checkout Summary
        checkoutSummaryList.innerHTML = '';
        cart.forEach(item => {
            const summaryRow = document.createElement('div');
            summaryRow.className = 'checkout-summary-item';
            summaryRow.innerHTML = `
                <span class="summary-item-name">${item.name} (${item.size}) <span class="text-dark">x${item.quantity}</span></span>
                <span class="summary-item-price">₹${(item.price * item.quantity).toLocaleString('en-IN')}</span>
            `;
            checkoutSummaryList.appendChild(summaryRow);
        });

        // Totals
        const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
        const discount = subtotal * appliedDiscountPercent;
        const grandTotal = subtotal - discount;

        summarySubtotal.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
        if (discount > 0) {
            summaryDiscountRow.classList.remove('hidden');
            summaryDiscount.textContent = `-₹${Math.round(discount).toLocaleString('en-IN')}`;
        } else {
            summaryDiscountRow.classList.add('hidden');
        }
        summaryGrandTotal.textContent = `₹${Math.round(grandTotal).toLocaleString('en-IN')}`;

        // Show checkout modal overlay
        checkoutModalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeCheckoutModal() {
        checkoutModalOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    proceedCheckoutBtn.addEventListener('click', openCheckoutModal);
    checkoutCloseBtn.addEventListener('click', closeCheckoutModal);

    // Format Card Input: Add Space every 4 digits
    cardNumInput.addEventListener('input', (e) => {
        let val = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
        let formatted = '';
        for (let i = 0; i < val.length; i++) {
            if (i > 0 && i % 4 === 0) {
                formatted += ' ';
            }
            formatted += val[i];
        }
        e.target.value = formatted.slice(0, 19);
    });

    // Format Expiry Input: Add '/' after 2 digits
    cardExpiryInput.addEventListener('input', (e) => {
        let val = e.target.value.replace(/\D/g, '');
        if (val.length >= 2) {
            e.target.value = val.slice(0, 2) + '/' + val.slice(2, 4);
        } else {
            e.target.value = val;
        }
    });

    // Trigger Success and Confetti
    function triggerOrderSuccess() {
        // Clear Cart
        cart = [];
        appliedDiscountPercent = 0;
        appliedPromoCode = '';
        promoCodeInput.value = '';
        promoMsg.textContent = '';
        saveCartState();

        // Generate Random Order ID
        const randomNum = Math.floor(10000 + Math.random() * 90000);
        const randomSerial = Math.floor(10 + Math.random() * 89);
        successOrderId.textContent = `NR-${randomNum}-${randomSerial}`;

        // Close Checkout
        closeCheckoutModal();

        // Display Success Modal
        successModalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';

        // Render Gold Confetti
        confettiHolder.innerHTML = '';
        const colors = ['#d4af37', '#f3e5ab', '#aa7c11', '#ffffff', '#e0b034'];
        
        for (let i = 0; i < 60; i++) {
            const piece = document.createElement('div');
            piece.className = 'confetti-piece';
            
            // Random styling
            piece.style.left = `${Math.random() * 100}%`;
            piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            piece.style.width = `${5 + Math.random() * 8}px`;
            piece.style.height = `${5 + Math.random() * 8}px`;
            piece.style.animationDelay = `${Math.random() * 2}s`;
            piece.style.animationDuration = `${2 + Math.random() * 2.5}s`;
            piece.style.transform = `rotate(${Math.random() * 360}deg)`;
            
            confettiHolder.appendChild(piece);
        }
    }

    checkoutBillingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        triggerOrderSuccess();
    });

    // Close success overlay
    successCloseBtn.addEventListener('click', () => {
        successModalOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
        confettiHolder.innerHTML = ''; // clean confetti
    });


    /* ==========================================================================
       5. INTERACTIVE SKINCARE DIAGNOSTIC QUIZ
       ========================================================================== */
    // Quiz State Variables
    let currentQuestionIdx = 0;
    let quizAnswers = [];

    const quizQuestions = [
        {
            question: "What is your primary skin concern?",
            options: [
                { text: "Dehydration, Dullness, Uneven Texture", type: "mist" },
                { text: "Sun Tan, Dead Skin Cells, Hyperpigmentation", type: "tan" },
                { text: "Tired/Fatigued skin looking for a quick boost", type: "mist" }
            ]
        },
        {
            question: "What form of skin treatment fits your schedule best?",
            options: [
                { text: "A rapid, refreshing spray ritual that takes 2 seconds", type: "mist" },
                { text: "A therapeutic, deep cleansing face pack applied weekly", type: "tan" },
                { text: "Hydration layering under or over cosmetic makeup", type: "mist" }
            ]
        }
    ];

    // Quiz Navigation
    startQuizBtn.addEventListener('click', () => {
        quizIntroStep.classList.add('hidden');
        quizQuestionStep.classList.remove('hidden');
        currentQuestionIdx = 0;
        quizAnswers = [];
        showQuizQuestion();
    });

    restartQuizBtn.addEventListener('click', () => {
        quizResultStep.classList.add('hidden');
        quizQuestionStep.classList.remove('hidden');
        currentQuestionIdx = 0;
        quizAnswers = [];
        showQuizQuestion();
    });

    function showQuizQuestion() {
        const question = quizQuestions[currentQuestionIdx];
        
        // Progress Fill
        const progress = ((currentQuestionIdx) / quizQuestions.length) * 100;
        quizProgressFill.style.width = `${progress}%`;

        quizQuestionTitle.textContent = question.question;
        quizOptionsContainer.innerHTML = '';

        question.options.forEach((opt) => {
            const optBtn = document.createElement('button');
            optBtn.className = 'quiz-option-btn glass-card';
            optBtn.textContent = opt.text;
            optBtn.addEventListener('click', () => selectQuizOption(opt.type));
            quizOptionsContainer.appendChild(optBtn);
        });
    }

    function selectQuizOption(type) {
        quizAnswers.push(type);
        currentQuestionIdx++;

        if (currentQuestionIdx < quizQuestions.length) {
            showQuizQuestion();
        } else {
            showQuizResult();
        }
    }

    function showQuizResult() {
        quizQuestionStep.classList.add('hidden');
        quizResultStep.classList.remove('hidden');
        quizProgressFill.style.width = '100%';

        // Tally answers to determine recommendation
        const count = quizAnswers.reduce((acc, val) => {
            acc[val] = (acc[val] || 0) + 1;
            return acc;
        }, {});

        const resultType = (count['tan'] || 0) > (count['mist'] || 0) ? 'tan' : 'mist';

        // Display match recommendations
        if (resultType === 'mist') {
            recommendedProductName.textContent = "Glow Spray Face Mist";
            recommendedProductImg.src = "assets/glow_spray_mist.png";
            recommendedProductDesc.textContent = "Your skin craves rapid, micro-molecular hydration! The Glow Spray Face Mist provides immediate Aloe-infused refreshment and a luxurious dewy look, perfect for day and night rituals.";
            
            // Set ATC parameters on the quiz button
            quizAddToCartBtn.setAttribute('data-id', 'glow-mist-100ml');
            quizAddToCartBtn.setAttribute('data-name', 'Glow Spray Face Mist');
            quizAddToCartBtn.setAttribute('data-price', '249');
            quizAddToCartBtn.setAttribute('data-size', '100ml');
            quizAddToCartBtn.setAttribute('data-img', 'assets/glow_spray_mist.png');
        } else {
            recommendedProductName.textContent = "Tan Removal Pack";
            recommendedProductImg.src = "assets/tan_removal_pack.png";
            recommendedProductDesc.textContent = "Your answers indicate concerns with sun exposure or dead skin build-up. Our premium Tan Removal Pack utilizes natural Turmeric, Coffee, and Gram Flour to exfoliate, detoxify, and brighten your complexion.";

            // Set ATC parameters on the quiz button
            quizAddToCartBtn.setAttribute('data-id', 'tan-pack-100g');
            quizAddToCartBtn.setAttribute('data-name', 'Tan Removal Pack');
            quizAddToCartBtn.setAttribute('data-price', '299');
            quizAddToCartBtn.setAttribute('data-size', '100g');
            quizAddToCartBtn.setAttribute('data-img', 'assets/tan_removal_pack.png');
        }
    }

    quizAddToCartBtn.addEventListener('click', () => {
        const id = quizAddToCartBtn.getAttribute('data-id');
        const name = quizAddToCartBtn.getAttribute('data-name');
        const price = quizAddToCartBtn.getAttribute('data-price');
        const size = quizAddToCartBtn.getAttribute('data-size');
        const img = quizAddToCartBtn.getAttribute('data-img');
        
        addToCart(id, name, price, size, img);
        
        // Return quiz to intro step silently
        quizResultStep.classList.add('hidden');
        quizIntroStep.classList.remove('hidden');
    });


    /* ==========================================================================
       6. REVIEW SUBMISSION & NEWSLETTER LOGIC
       ========================================================================== */
    // Add Review Form Submission
    addReviewForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('reviewer-name').value.trim();
        const rating = parseInt(document.querySelector('input[name="rating"]:checked').value);
        const title = document.getElementById('review-title').value.trim();
        const text = document.getElementById('review-text').value.trim();

        // Create HTML template for new review
        const reviewCard = document.createElement('div');
        reviewCard.className = 'review-card glass-card';

        // Stars rendering
        let starsHtml = '';
        for (let i = 1; i <= 5; i++) {
            if (i <= rating) {
                starsHtml += '<i class="fa-solid fa-star"></i>';
            } else {
                starsHtml += '<i class="fa-regular fa-star" style="color:#6e6e73"></i>';
            }
        }

        // Date formatted
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        const currentDate = new Date().toLocaleDateString('en-US', options);

        reviewCard.innerHTML = `
            <div class="review-header">
                <div class="reviewer-info">
                    <span class="reviewer-name">${name}</span>
                    <span class="buyer-badge"><i class="fa-solid fa-circle-check"></i> Verified Client</span>
                </div>
                <div class="review-rating">
                    ${starsHtml}
                </div>
            </div>
            <h4 class="review-title">${title}</h4>
            <p class="review-body">${text}</p>
            <span class="review-date">${currentDate}</span>
        `;

        // Prepend inside container and scroll it
        reviewsContainer.insertBefore(reviewCard, reviewsContainer.firstChild);
        reviewsContainer.scrollTop = 0;

        // Reset form
        addReviewForm.reset();
        
        // Highlight new review visually with border flash
        reviewCard.style.borderColor = '#d4af37';
        setTimeout(() => {
            reviewCard.style.borderColor = 'rgba(212, 175, 55, 0.18)';
        }, 2000);
    });

    // Newsletter Submission Form
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        newsletterForm.classList.add('hidden');
        newsletterMsg.classList.remove('hidden');
        newsletterForm.reset();
    });

    // --- Hero Slider Auto-rotation ---
    const slides = document.querySelectorAll(".slide");
    let currentSlide = 0;
    if (slides.length > 0) {
        setInterval(() => {
            slides[currentSlide].classList.remove("active");
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add("active");
        }, 5000);
    }

});
