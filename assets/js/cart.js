(function () {
    var cfg = window.L4E_CONFIG || {};
    var storageKey = (cfg.STORAGE_KEYS && cfg.STORAGE_KEYS.cart) || 'l4e_cart';
    var checkoutCfg = cfg.CHECKOUT_CONFIG || {};
    var liveServiceIds = cfg.LIVE_SERVICE_IDS || [];

    var currentView = 'items';
    var isSubmitting = false;
    var lastStatusState = null;

    function t(key, params) {
        return window.L4E_I18N && window.L4E_I18N.t ? window.L4E_I18N.t(key, params) : key;
    }

    function getLang() {
        return window.L4E_I18N && window.L4E_I18N.getLang ? window.L4E_I18N.getLang() : 'en';
    }

    function formatUsd(cents) {
        return '$' + ((Number(cents) || 0) / 100).toFixed(2) + ' USD';
    }

    function getProductInfo(id) {
        var catalog = window.L4E_CATALOG || {};
        var item = catalog[id];
        if (!item) {
            return { id: id, priceCents: 0, title: id };
        }
        var lang = getLang();
        var title = typeof item.name === 'object'
            ? (item.name[lang] || item.name.en || item.name.es || id)
            : String(item.name || id);
        return {
            id: item.id || id,
            priceCents: Number(item.priceCents) || 0,
            title: title
        };
    }

    function readCart() {
        try {
            var raw = window.localStorage.getItem(storageKey);
            if (!raw) return [];
            var parsed = JSON.parse(raw);
            if (!Array.isArray(parsed)) return [];
            return parsed
                .filter(function (entry) { return entry && typeof entry.id === 'string' && Number(entry.qty) > 0; })
                .map(function (entry) { return { id: entry.id, qty: Math.min(99, Math.floor(Number(entry.qty))) }; });
        } catch (e) {
            return [];
        }
    }

    function writeCart(items) {
        try {
            window.localStorage.setItem(storageKey, JSON.stringify(items));
        } catch (e) {}
        updateBadges(items);
        var modal = document.getElementById('cart-modal');
        if (modal && modal.open) {
            renderActiveView();
        }
    }

    function getCount(items) {
        var list = items || readCart();
        return list.reduce(function (acc, item) { return acc + item.qty; }, 0);
    }

    function getTotalCents(items) {
        var list = items || readCart();
        return list.reduce(function (acc, item) {
            var info = getProductInfo(item.id);
            return acc + info.priceCents * item.qty;
        }, 0);
    }

    function hasLiveService(items) {
        var list = items || readCart();
        return list.some(function (item) {
            return liveServiceIds.indexOf(item.id) !== -1;
        });
    }

    function updateBadges(items) {
        var count = getCount(items);
        var badges = document.querySelectorAll('[data-cart-badge]');
        for (var i = 0; i < badges.length; i++) {
            badges[i].textContent = String(count);
        }
    }

    function addItem(id, qty) {
        if (!id) return;
        var amount = Math.max(1, Math.floor(Number(qty) || 1));
        var items = readCart();
        var found = false;
        for (var i = 0; i < items.length; i++) {
            if (items[i].id === id) {
                items[i].qty = Math.min(99, items[i].qty + amount);
                found = true;
                break;
            }
        }
        if (!found) {
            items.push({ id: id, qty: amount });
        }
        writeCart(items);
    }

    function updateQty(id, delta) {
        var items = readCart();
        var next = [];
        for (var i = 0; i < items.length; i++) {
            if (items[i].id === id) {
                var newQty = items[i].qty + delta;
                if (newQty > 0) {
                    next.push({ id: id, qty: Math.min(99, newQty) });
                }
            } else {
                next.push(items[i]);
            }
        }
        writeCart(next);
    }

    function removeItem(id) {
        var items = readCart().filter(function (entry) { return entry.id !== id; });
        writeCart(items);
    }

    function clearCart() {
        writeCart([]);
    }

    function createEl(tag, className, text) {
        var el = document.createElement(tag);
        if (className) el.className = className;
        if (text !== undefined && text !== null) el.textContent = text;
        return el;
    }

    function getSelectedGateway(dialog) {
        var checked = dialog.querySelector('input[name="payment_method"]:checked');
        return checked ? checked.value : 'n1co';
    }

    function showCheckoutError(dialog, message) {
        var box = dialog.querySelector('#checkout-error-box');
        var textEl = dialog.querySelector('#checkout-error-text');
        if (!box || !textEl) return;
        if (!message) {
            box.classList.add('hidden');
            textEl.textContent = '';
            return;
        }
        textEl.textContent = message;
        box.classList.remove('hidden');
    }

    function syncPaymentMethodUI(dialog) {
        var gateway = getSelectedGateway(dialog);
        var n1coBtn = dialog.querySelector('#pay-n1co-btn');
        var paypalWrap = dialog.querySelector('#paypal-action-wrap');
        if (n1coBtn) n1coBtn.classList.toggle('hidden', gateway !== 'n1co');
        if (paypalWrap) paypalWrap.classList.toggle('hidden', gateway !== 'paypal');
    }

    function updateStaticLabels(dialog) {
        var items = readCart();
        var count = getCount(items);
        var totalFormatted = formatUsd(getTotalCents(items));

        var titleEl = dialog.querySelector('#cart-modal-title');
        if (titleEl) titleEl.textContent = t('cart.title');

        var backBtn = dialog.querySelector('#cart-back-btn');
        if (backBtn) {
            backBtn.setAttribute('aria-label', t('cart.backToCart'));
            backBtn.setAttribute('title', t('cart.backToCart'));
        }

        var closeBtn = dialog.querySelector('#cart-close-btn');
        if (closeBtn) {
            closeBtn.setAttribute('aria-label', t('cart.close'));
            closeBtn.setAttribute('title', t('cart.close'));
        }

        var pill1 = dialog.querySelector('#step-pill-1');
        var pill2 = dialog.querySelector('#step-pill-2');
        if (pill1) pill1.textContent = t('cart.stepPill1');
        if (pill2) pill2.textContent = t('cart.stepPill2');

        var subEl = dialog.querySelector('#cart-step-subtitle');
        if (subEl) {
            if (currentView === 'items') subEl.textContent = t('cart.stepSubtitle1');
            else if (currentView === 'checkout') subEl.textContent = t('cart.stepSubtitle2');
            else subEl.textContent = t('cart.stepSubtitle3');
        }

        var subtotalLabel = dialog.querySelector('#cart-subtotal-label');
        if (subtotalLabel) subtotalLabel.textContent = t('cart.subtotal');

        var totalPrice = dialog.querySelector('#cart-total-price');
        if (totalPrice) totalPrice.textContent = totalFormatted;

        var clearBtn = dialog.querySelector('#clear-cart-btn');
        if (clearBtn) clearBtn.textContent = t('cart.clear');

        var goCheckoutLabel = dialog.querySelector('#go-to-checkout-label');
        if (goCheckoutLabel) goCheckoutLabel.textContent = t('cart.continueToCheckout');

        var summaryCountText = count + ' ' + t(count === 1 ? 'cart.itemSingular' : 'cart.itemPlural');
        var summaryLabel = dialog.querySelector('#checkout-summary-label');
        if (summaryLabel) summaryLabel.textContent = t('cart.orderSummary', { count: summaryCountText });

        var summaryTotal = dialog.querySelector('#checkout-summary-total');
        if (summaryTotal) summaryTotal.textContent = totalFormatted;

        var deliveryHeading = dialog.querySelector('#checkout-delivery-heading');
        if (deliveryHeading) deliveryHeading.textContent = t('cart.deliverySectionTitle');

        var nameLabel = dialog.querySelector('#buyer-name-label');
        if (nameLabel) nameLabel.textContent = t('cart.buyerName');
        var nameInput = dialog.querySelector('#buyer-name');
        if (nameInput) nameInput.placeholder = t('cart.buyerNamePlaceholder');

        var emailLabel = dialog.querySelector('#buyer-email-label');
        if (emailLabel) emailLabel.textContent = t('cart.buyerEmail');
        var emailInput = dialog.querySelector('#buyer-email');
        if (emailInput) emailInput.placeholder = t('cart.buyerEmailPlaceholder');
        var emailHint = dialog.querySelector('#buyer-email-hint');
        if (emailHint) emailHint.textContent = t('cart.buyerEmailHint');

        var phoneLabel = dialog.querySelector('#buyer-phone-label');
        if (phoneLabel) phoneLabel.textContent = t('cart.buyerPhone');
        var phoneInput = dialog.querySelector('#buyer-phone');
        if (phoneInput) phoneInput.placeholder = t('cart.buyerPhonePlaceholder');

        var phoneTag = dialog.querySelector('#buyer-phone-tag');
        if (phoneTag) {
            var isLive = hasLiveService(items);
            phoneTag.textContent = t(isLive ? 'cart.phoneRecommendedTag' : 'cart.phoneOptionalTag');
            phoneTag.className = isLive ? 'font-semibold text-amber-600' : 'font-normal text-slate-400';
        }

        var pmHeading = dialog.querySelector('#checkout-pm-heading');
        if (pmHeading) pmHeading.textContent = t('cart.paymentMethod');

        var n1coTitle = dialog.querySelector('#pm-n1co-title');
        if (n1coTitle) n1coTitle.textContent = t('cart.gatewayCardTitle');
        var n1coBadge = dialog.querySelector('#pm-n1co-badge');
        if (n1coBadge) n1coBadge.textContent = t('cart.gatewayPrimaryBadge');
        var n1coDesc = dialog.querySelector('#pm-n1co-desc');
        if (n1coDesc) n1coDesc.textContent = t('cart.gatewayCardDesc');

        var ppTitle = dialog.querySelector('#pm-paypal-title');
        if (ppTitle) ppTitle.textContent = t('cart.gatewayPaypalTitle');
        var ppBadge = dialog.querySelector('#pm-paypal-badge');
        if (ppBadge) ppBadge.textContent = t('cart.gatewaySecondaryBadge');
        var ppDesc = dialog.querySelector('#pm-paypal-desc');
        if (ppDesc) ppDesc.textContent = t('cart.gatewayPaypalDesc');

        var legalPrefix = dialog.querySelector('#legal-prefix');
        if (legalPrefix) legalPrefix.textContent = t('cart.acceptTermsPrefix');
        var legalTerms = dialog.querySelector('#legal-terms-link');
        if (legalTerms) legalTerms.textContent = t('cart.termsLink');
        var legalAnd = dialog.querySelector('#legal-and');
        if (legalAnd) legalAnd.textContent = t('cart.andWord');
        var legalPrivacy = dialog.querySelector('#legal-privacy-link');
        if (legalPrivacy) legalPrivacy.textContent = t('cart.privacyLink');

        var n1coLabel = dialog.querySelector('#pay-n1co-label');
        if (n1coLabel && !isSubmitting) {
            n1coLabel.textContent = t('cart.payCardBtn', { amount: totalFormatted });
        }
        var ppBtnLabel = dialog.querySelector('#pay-paypal-label');
        if (ppBtnLabel && !isSubmitting) {
            ppBtnLabel.textContent = t('cart.payPaypalBtn', { amount: totalFormatted });
        }
        var secNote = dialog.querySelector('#checkout-security-note');
        if (secNote) secNote.textContent = t('cart.securityNote');
    }

    function ensureModal() {
        var existing = document.getElementById('cart-modal');
        if (existing) return existing;

        var dialog = createEl('dialog', 'p-0 m-auto bg-transparent border-0 max-w-lg w-[calc(100%-2rem)] rounded-3xl shadow-2xl');
        dialog.id = 'cart-modal';
        dialog.innerHTML = ''
            + '<div class="bg-white rounded-3xl w-full max-h-[85dvh] flex flex-col overflow-hidden border border-slate-200">'
            + '  <div class="bg-slate-900 text-white p-4 sm:p-5 flex items-center justify-between flex-shrink-0">'
            + '    <div class="flex items-center gap-2.5 min-w-0">'
            + '      <button type="button" id="cart-back-btn" class="hidden w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors flex-shrink-0">'
            + '        <i class="fa-solid fa-arrow-left text-xs"></i>'
            + '      </button>'
            + '      <i id="cart-header-icon" class="fa-solid fa-bag-shopping text-emerald-400"></i>'
            + '      <div class="min-w-0">'
            + '        <h3 id="cart-modal-title" class="font-display font-bold text-base sm:text-lg leading-tight truncate"></h3>'
            + '        <p id="cart-step-subtitle" class="text-[11px] text-slate-400 leading-tight"></p>'
            + '      </div>'
            + '    </div>'
            + '    <button type="button" id="cart-close-btn" class="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors flex-shrink-0">'
            + '      <i class="fa-solid fa-xmark"></i>'
            + '    </button>'
            + '  </div>'
            + '  <div id="cart-stepper" class="grid grid-cols-2 bg-slate-50 border-b border-slate-200 text-[11px] font-bold flex-shrink-0">'
            + '    <div id="step-pill-1" class="py-2 text-center border-b-2 border-brand-600 text-brand-600"></div>'
            + '    <div id="step-pill-2" class="py-2 text-center border-b-2 border-transparent text-slate-400"></div>'
            + '  </div>'
            + '  <div class="p-5 sm:p-6 overflow-y-auto overscroll-contain flex-1 min-h-0">'
            + '    <div id="cart-view-items" class="space-y-3 text-sm">'
            + '      <div id="cart-items-container" class="space-y-3"></div>'
            + '    </div>'
            + '    <form id="cart-view-checkout" class="hidden space-y-5 text-sm" novalidate>'
            + '      <details class="rounded-2xl bg-slate-50 border border-slate-200 p-3.5">'
            + '        <summary class="flex items-center justify-between cursor-pointer list-none font-bold text-slate-800 text-xs sm:text-sm">'
            + '          <span class="flex items-center gap-2">'
            + '            <i class="fa-solid fa-receipt text-brand-600"></i>'
            + '            <span id="checkout-summary-label"></span>'
            + '          </span>'
            + '          <span id="checkout-summary-total" class="text-brand-600 font-extrabold"></span>'
            + '        </summary>'
            + '        <ul id="checkout-summary-list" class="mt-3 pt-3 border-t border-slate-200 space-y-1.5 text-xs text-slate-600"></ul>'
            + '      </details>'
            + '      <div class="space-y-3">'
            + '        <h4 id="checkout-delivery-heading" class="font-bold text-slate-900 text-xs uppercase tracking-wider"></h4>'
            + '        <div>'
            + '          <label for="buyer-name" class="block text-xs font-semibold text-slate-700 mb-1">'
            + '            <span id="buyer-name-label"></span> <span class="text-rose-500">*</span>'
            + '          </label>'
            + '          <input type="text" id="buyer-name" required autocomplete="name" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none">'
            + '        </div>'
            + '        <div>'
            + '          <label for="buyer-email" class="block text-xs font-semibold text-slate-700 mb-1">'
            + '            <span id="buyer-email-label"></span> <span class="text-rose-500">*</span>'
            + '          </label>'
            + '          <input type="email" id="buyer-email" required autocomplete="email" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none">'
            + '          <p id="buyer-email-hint" class="text-[11px] text-slate-500 mt-1"></p>'
            + '        </div>'
            + '        <div>'
            + '          <label for="buyer-phone" class="block text-xs font-semibold text-slate-700 mb-1">'
            + '            <span id="buyer-phone-label"></span> <span id="buyer-phone-tag" class="font-normal text-slate-400"></span>'
            + '          </label>'
            + '          <input type="tel" id="buyer-phone" autocomplete="tel" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none">'
            + '        </div>'
            + '      </div>'
            + '      <div class="space-y-2.5">'
            + '        <h4 id="checkout-pm-heading" class="font-bold text-slate-900 text-xs uppercase tracking-wider"></h4>'
            + '        <label class="block cursor-pointer">'
            + '          <input type="radio" name="payment_method" value="n1co" class="peer sr-only" checked>'
            + '          <div class="p-3.5 rounded-2xl border-2 border-slate-200 bg-white peer-checked:border-brand-600 peer-checked:bg-brand-50/40 transition-all">'
            + '            <div class="flex items-start justify-between gap-2">'
            + '              <div class="flex items-center gap-2.5">'
            + '                <span class="w-9 h-9 rounded-xl bg-brand-100 text-brand-700 flex items-center justify-center text-base flex-shrink-0">'
            + '                  <i class="fa-regular fa-credit-card"></i>'
            + '                </span>'
            + '                <div>'
            + '                  <div class="flex items-center gap-2 flex-wrap">'
            + '                    <span id="pm-n1co-title" class="font-bold text-slate-900 text-xs sm:text-sm"></span>'
            + '                    <span id="pm-n1co-badge" class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800"></span>'
            + '                  </div>'
            + '                  <p id="pm-n1co-desc" class="text-[11px] text-slate-500 mt-0.5"></p>'
            + '                </div>'
            + '              </div>'
            + '            </div>'
            + '          </div>'
            + '        </label>'
            + '        <label class="block cursor-pointer">'
            + '          <input type="radio" name="payment_method" value="paypal" class="peer sr-only">'
            + '          <div class="p-3.5 rounded-2xl border-2 border-slate-200 bg-white peer-checked:border-indigo-600 peer-checked:bg-indigo-50/40 transition-all">'
            + '            <div class="flex items-start justify-between gap-2">'
            + '              <div class="flex items-center gap-2.5">'
            + '                <span class="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center text-base flex-shrink-0">'
            + '                  <i class="fa-brands fa-paypal"></i>'
            + '                </span>'
            + '                <div>'
            + '                  <div class="flex items-center gap-2 flex-wrap">'
            + '                    <span id="pm-paypal-title" class="font-bold text-slate-900 text-xs sm:text-sm"></span>'
            + '                    <span id="pm-paypal-badge" class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600"></span>'
            + '                  </div>'
            + '                  <p id="pm-paypal-desc" class="text-[11px] text-slate-500 mt-0.5"></p>'
            + '                </div>'
            + '              </div>'
            + '            </div>'
            + '          </div>'
            + '        </label>'
            + '      </div>'
            + '      <label class="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">'
            + '        <input type="checkbox" id="checkout-legal-check" required class="mt-0.5 w-4 h-4 text-brand-600 rounded border-slate-300 focus:ring-brand-500">'
            + '        <span class="text-xs text-slate-600 leading-snug">'
            + '          <span id="legal-prefix"></span>'
            + '          <a href="#" id="legal-terms-link" data-modal-tab="terms" class="text-brand-600 font-semibold underline"></a>'
            + '          <span id="legal-and"></span>'
            + '          <a href="#" id="legal-privacy-link" data-modal-tab="privacy" class="text-brand-600 font-semibold underline"></a>.'
            + '        </span>'
            + '      </label>'
            + '      <div id="checkout-error-box" class="hidden p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-start gap-2">'
            + '        <i class="fa-solid fa-circle-exclamation mt-0.5"></i>'
            + '        <span id="checkout-error-text"></span>'
            + '      </div>'
            + '    </form>'
            + '    <div id="cart-view-status" class="hidden text-center py-4 space-y-4">'
            + '      <div id="status-icon-wrap" class="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-3xl mx-auto">'
            + '        <i id="status-icon" class="fa-solid fa-circle-check"></i>'
            + '      </div>'
            + '      <div>'
            + '        <h4 id="status-title" class="font-display font-bold text-xl text-slate-900"></h4>'
            + '        <p id="status-message" class="text-sm text-slate-600 mt-1.5 leading-relaxed"></p>'
            + '      </div>'
            + '      <div id="status-meta" class="hidden p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1 text-left"></div>'
            + '    </div>'
            + '  </div>'
            + '  <div id="cart-footer-step1" class="p-4 sm:p-5 bg-slate-50 border-t border-slate-200 space-y-3 flex-shrink-0">'
            + '    <div class="flex items-center justify-between font-bold text-slate-900">'
            + '      <span id="cart-subtotal-label"></span>'
            + '      <span id="cart-total-price" class="text-xl text-brand-600"></span>'
            + '    </div>'
            + '    <div class="flex flex-col sm:flex-row gap-2">'
            + '      <button type="button" id="go-to-checkout-btn" disabled class="flex-1 py-3 px-4 rounded-xl bg-brand-600 disabled:bg-slate-300 hover:bg-brand-700 text-white font-bold text-xs sm:text-sm transition-colors flex items-center justify-center gap-2">'
            + '        <span id="go-to-checkout-label"></span>'
            + '        <i class="fa-solid fa-arrow-right text-xs"></i>'
            + '      </button>'
            + '      <button type="button" id="clear-cart-btn" class="sm:w-auto px-4 py-3 rounded-xl bg-white hover:bg-rose-50 text-rose-700 border border-rose-200 font-bold text-xs transition-colors"></button>'
            + '    </div>'
            + '    <a id="cart-footer-store-link" href="store.html" class="hidden w-full py-2.5 px-4 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 font-semibold text-xs transition-colors flex items-center justify-center gap-2">'
            + '      <i class="fa-solid fa-store text-brand-600 text-xs"></i>'
            + '      <span id="cart-footer-store-label"></span>'
            + '    </a>'
            + '  </div>'
            + '  <div id="cart-footer-step2" class="hidden p-4 sm:p-5 bg-slate-50 border-t border-slate-200 space-y-2.5 flex-shrink-0">'
            + '    <button type="button" id="pay-n1co-btn" class="w-full py-3.5 px-4 rounded-xl bg-brand-600 hover:bg-brand-700 disabled:bg-slate-300 text-white font-bold text-sm shadow-md transition-colors flex items-center justify-center gap-2">'
            + '      <i class="fa-solid fa-lock text-xs"></i>'
            + '      <span id="pay-n1co-label"></span>'
            + '    </button>'
            + '    <div id="paypal-action-wrap" class="hidden space-y-2">'
            + '      <div id="paypal-sdk-slot"></div>'
            + '      <button type="button" id="pay-paypal-btn" class="w-full py-3.5 px-4 rounded-xl bg-[#003087] hover:bg-[#002366] disabled:bg-slate-300 text-white font-bold text-sm shadow-md transition-colors flex items-center justify-center gap-2">'
            + '        <i class="fa-brands fa-paypal text-base"></i>'
            + '        <span id="pay-paypal-label"></span>'
            + '      </button>'
            + '    </div>'
            + '    <p class="text-[11px] text-slate-500 text-center flex items-center justify-center gap-1.5">'
            + '      <i class="fa-solid fa-shield-halved text-emerald-600"></i>'
            + '      <span id="checkout-security-note"></span>'
            + '    </p>'
            + '  </div>'
            + '  <div id="cart-footer-step3" class="hidden p-4 sm:p-5 bg-slate-50 border-t border-slate-200 flex-shrink-0">'
            + '    <button type="button" id="status-primary-btn" class="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition-colors"></button>'
            + '  </div>'
            + '</div>';

        document.body.appendChild(dialog);

        dialog.addEventListener('click', function (event) {
            if (event.target === dialog) {
                closeCart();
            }
        });

        dialog.addEventListener('close', function () {
            if (window.L4E_LAYOUT && window.L4E_LAYOUT.syncBackgroundScrollLock) {
                window.L4E_LAYOUT.syncBackgroundScrollLock();
            }
        });

        dialog.querySelector('#cart-close-btn').addEventListener('click', closeCart);

        dialog.querySelector('#cart-back-btn').addEventListener('click', function () {
            showCheckoutError(dialog, '');
            setView('items');
        });

        dialog.querySelector('#go-to-checkout-btn').addEventListener('click', function () {
            if (readCart().length === 0) return;
            showCheckoutError(dialog, '');
            setView('checkout');
        });

        dialog.querySelector('#clear-cart-btn').addEventListener('click', function () {
            clearCart();
        });

        var radios = dialog.querySelectorAll('input[name="payment_method"]');
        for (var r = 0; r < radios.length; r++) {
            radios[r].addEventListener('change', function () {
                syncPaymentMethodUI(dialog);
            });
        }

        var legalLinks = dialog.querySelectorAll('#legal-terms-link, #legal-privacy-link');
        for (var l = 0; l < legalLinks.length; l++) {
            legalLinks[l].addEventListener('click', function (event) {
                event.preventDefault();
                event.stopPropagation();
                var tab = this.getAttribute('data-modal-tab') || 'terms';
                if (window.L4E_INFO_MODAL && window.L4E_INFO_MODAL.open) {
                    window.L4E_INFO_MODAL.open(tab);
                }
            });
        }

        dialog.querySelector('#pay-n1co-btn').addEventListener('click', function () {
            startHostedCheckout(dialog, 'n1co');
        });

        dialog.querySelector('#pay-paypal-btn').addEventListener('click', function () {
            startHostedCheckout(dialog, 'paypal');
        });

        dialog.querySelector('#cart-view-checkout').addEventListener('submit', function (event) {
            event.preventDefault();
            startHostedCheckout(dialog, getSelectedGateway(dialog));
        });

        dialog.querySelector('#status-primary-btn').addEventListener('click', function () {
            if (lastStatusState && (lastStatusState.kind === 'error' || lastStatusState.kind === 'cancelled')) {
                if (readCart().length > 0) {
                    setView('checkout');
                    return;
                }
            }
            closeCart();
        });

        updateStaticLabels(dialog);
        return dialog;
    }

    function setView(viewName) {
        currentView = viewName;
        var dialog = ensureModal();

        var isItems = viewName === 'items';
        var isCheckout = viewName === 'checkout';
        var isStatus = viewName === 'status';

        dialog.querySelector('#cart-view-items').classList.toggle('hidden', !isItems);
        dialog.querySelector('#cart-view-checkout').classList.toggle('hidden', !isCheckout);
        dialog.querySelector('#cart-view-status').classList.toggle('hidden', !isStatus);

        dialog.querySelector('#cart-footer-step1').classList.toggle('hidden', !isItems);
        dialog.querySelector('#cart-footer-step2').classList.toggle('hidden', !isCheckout);
        dialog.querySelector('#cart-footer-step3').classList.toggle('hidden', !isStatus);

        dialog.querySelector('#cart-back-btn').classList.toggle('hidden', !isCheckout);
        dialog.querySelector('#cart-header-icon').classList.toggle('hidden', isCheckout);
        dialog.querySelector('#cart-stepper').classList.toggle('hidden', isStatus);

        var pill1 = dialog.querySelector('#step-pill-1');
        var pill2 = dialog.querySelector('#step-pill-2');
        if (pill1 && pill2) {
            pill1.className = isItems
                ? 'py-2 text-center border-b-2 border-brand-600 text-brand-600'
                : 'py-2 text-center border-b-2 border-emerald-500 text-emerald-600';
            pill2.className = isCheckout
                ? 'py-2 text-center border-b-2 border-brand-600 text-brand-600'
                : 'py-2 text-center border-b-2 border-transparent text-slate-400';
        }

        renderActiveView();
    }

    function renderItemsView() {
        var dialog = ensureModal();
        var container = dialog.querySelector('#cart-items-container');
        var checkoutBtn = dialog.querySelector('#go-to-checkout-btn');
        var clearBtn = dialog.querySelector('#clear-cart-btn');
        container.textContent = '';

        var items = readCart();
        var isEmpty = items.length === 0;
        if (checkoutBtn) checkoutBtn.disabled = isEmpty;
        var footerStoreLink = dialog.querySelector('#cart-footer-store-link');
        var footerStoreLabel = dialog.querySelector('#cart-footer-store-label');
        if (footerStoreLink) {
            footerStoreLink.setAttribute('href', (cfg.ROUTES && cfg.ROUTES.store) || 'store.html');
            footerStoreLink.classList.toggle('hidden', isEmpty);
        }
        if (footerStoreLabel) {
            footerStoreLabel.textContent = t('cart.goToStore');
        }
        if (clearBtn) {
            clearBtn.disabled = isEmpty;
            clearBtn.classList.toggle('opacity-50', isEmpty);
            clearBtn.classList.toggle('cursor-not-allowed', isEmpty);
        }

        if (isEmpty) {
            var empty = createEl('div', 'text-center py-8 space-y-3');
            var iconBox = createEl('div', 'w-14 h-14 mx-auto rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center text-2xl');
            iconBox.appendChild(createEl('i', 'fa-solid fa-bag-shopping'));
            empty.appendChild(iconBox);
            empty.appendChild(createEl('h4', 'font-display font-bold text-slate-900 text-base sm:text-lg', t('cart.emptyTitle')));
            empty.appendChild(createEl('p', 'text-xs sm:text-sm text-slate-500 max-w-xs mx-auto', t('cart.emptyDesc')));
            var storeBtn = createEl('a', 'inline-flex items-center gap-2 mt-2 px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs sm:text-sm font-bold transition', t('cart.goToStore'));
            storeBtn.setAttribute('href', (cfg.ROUTES && cfg.ROUTES.store) || 'store.html');
            empty.appendChild(storeBtn);
            container.appendChild(empty);
            return;
        }

        items.forEach(function (entry) {
            var info = getProductInfo(entry.id);
            var row = createEl('div', 'flex items-center justify-between gap-3 p-3.5 rounded-2xl border border-slate-200 bg-slate-50/80');

            var left = createEl('div', 'min-w-0 flex-1');
            left.appendChild(createEl('p', 'font-bold text-xs sm:text-sm text-slate-900 truncate', info.title));
            left.appendChild(createEl('p', 'text-xs text-slate-500 mt-0.5', formatUsd(info.priceCents) + ' × ' + entry.qty));
            row.appendChild(left);

            var controls = createEl('div', 'flex items-center gap-2 flex-shrink-0');
            var qtyWrap = createEl('div', 'inline-flex items-center rounded-xl border border-slate-200 bg-white overflow-hidden');

            var decBtn = createEl('button', 'w-7 h-7 text-slate-700 hover:bg-slate-100 font-bold text-xs transition-colors', '−');
            decBtn.type = 'button';
            decBtn.addEventListener('click', function () { updateQty(entry.id, -1); });

            var qtySpan = createEl('span', 'w-7 text-center text-xs font-bold text-slate-900', String(entry.qty));

            var incBtn = createEl('button', 'w-7 h-7 text-slate-700 hover:bg-slate-100 font-bold text-xs transition-colors', '+');
            incBtn.type = 'button';
            incBtn.addEventListener('click', function () { updateQty(entry.id, 1); });

            qtyWrap.appendChild(decBtn);
            qtyWrap.appendChild(qtySpan);
            qtyWrap.appendChild(incBtn);
            controls.appendChild(qtyWrap);

            var delBtn = createEl('button', 'w-8 h-8 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 flex items-center justify-center transition-colors');
            delBtn.type = 'button';
            delBtn.setAttribute('aria-label', t('cart.removeItem'));
            delBtn.setAttribute('title', t('cart.removeItem'));
            delBtn.appendChild(createEl('i', 'fa-solid fa-trash-can text-xs'));
            delBtn.addEventListener('click', function () { removeItem(entry.id); });
            controls.appendChild(delBtn);

            row.appendChild(controls);
            container.appendChild(row);
        });
    }

    function renderCheckoutSummary() {
        var dialog = ensureModal();
        var items = readCart();
        if (items.length === 0) {
            setView('items');
            return;
        }

        var listEl = dialog.querySelector('#checkout-summary-list');
        if (listEl) {
            listEl.textContent = '';
            items.forEach(function (entry) {
                var info = getProductInfo(entry.id);
                var li = createEl('li', 'flex items-center justify-between gap-2');
                li.appendChild(createEl('span', 'truncate', info.title + ' × ' + entry.qty));
                li.appendChild(createEl('span', 'font-bold text-slate-800 flex-shrink-0', formatUsd(info.priceCents * entry.qty)));
                listEl.appendChild(li);
            });
        }
        syncPaymentMethodUI(dialog);
    }

    function renderStatusView() {
        var dialog = ensureModal();
        var state = lastStatusState || { kind: 'pending' };

        var iconWrap = dialog.querySelector('#status-icon-wrap');
        var icon = dialog.querySelector('#status-icon');
        var titleEl = dialog.querySelector('#status-title');
        var msgEl = dialog.querySelector('#status-message');
        var metaEl = dialog.querySelector('#status-meta');
        var primaryBtn = dialog.querySelector('#status-primary-btn');

        var configByKind = {
            verifying: {
                wrapClass: 'w-16 h-16 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center text-3xl mx-auto',
                iconClass: 'fa-solid fa-spinner fa-spin',
                title: t('cart.verifyingTitle'),
                message: t('cart.verifyingDesc'),
                btnLabel: t('cart.doneBtn')
            },
            success: {
                wrapClass: 'w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-3xl mx-auto',
                iconClass: 'fa-solid fa-circle-check',
                title: t('cart.statusSuccessTitle'),
                message: t('cart.statusSuccessDesc'),
                btnLabel: t('cart.doneBtn')
            },
            pending: {
                wrapClass: 'w-16 h-16 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center text-3xl mx-auto',
                iconClass: 'fa-solid fa-clock',
                title: t('cart.statusPendingTitle'),
                message: t('cart.statusPendingDesc'),
                btnLabel: t('cart.doneBtn')
            },
            cancelled: {
                wrapClass: 'w-16 h-16 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center text-3xl mx-auto',
                iconClass: 'fa-solid fa-ban',
                title: t('cart.statusCancelledTitle'),
                message: t('cart.statusCancelledDesc'),
                btnLabel: t('cart.retryBtn')
            },
            error: {
                wrapClass: 'w-16 h-16 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center text-3xl mx-auto',
                iconClass: 'fa-solid fa-circle-exclamation',
                title: t('cart.statusErrorTitle'),
                message: state.customMessage || t('cart.statusErrorDesc'),
                btnLabel: t('cart.retryBtn')
            }
        };

        var viewCfg = configByKind[state.kind] || configByKind.pending;
        if (iconWrap) iconWrap.className = viewCfg.wrapClass;
        if (icon) icon.className = viewCfg.iconClass;
        if (titleEl) titleEl.textContent = viewCfg.title;
        if (msgEl) msgEl.textContent = viewCfg.message;
        if (primaryBtn) primaryBtn.textContent = viewCfg.btnLabel;

        if (metaEl) {
            metaEl.textContent = '';
            var rows = [];
            if (state.orderId) rows.push({ label: t('cart.orderNumber'), value: String(state.orderId) });
            if (state.method) rows.push({ label: t('cart.statusMethodLabel'), value: String(state.method) });
            if (state.totalCents !== undefined && state.totalCents !== null) {
                rows.push({ label: t('cart.statusTotalLabel'), value: formatUsd(state.totalCents) });
            }
            if (state.email) rows.push({ label: t('cart.statusEmailLabel'), value: String(state.email) });

            if (rows.length > 0) {
                rows.forEach(function (row) {
                    var p = createEl('p', 'flex items-center justify-between gap-2');
                    p.appendChild(createEl('span', 'text-slate-500', row.label));
                    p.appendChild(createEl('strong', 'text-slate-900 font-semibold break-all text-right', row.value));
                    metaEl.appendChild(p);
                });
                metaEl.classList.remove('hidden');
            } else {
                metaEl.classList.add('hidden');
            }
        }
    }

    function renderActiveView() {
        var dialog = ensureModal();
        updateStaticLabels(dialog);
        if (currentView === 'items') {
            renderItemsView();
        } else if (currentView === 'checkout') {
            renderCheckoutSummary();
        } else {
            renderStatusView();
        }
    }

    function setButtonsBusy(dialog, busy) {
        isSubmitting = busy;
        var n1coBtn = dialog.querySelector('#pay-n1co-btn');
        var ppBtn = dialog.querySelector('#pay-paypal-btn');
        var n1coLabel = dialog.querySelector('#pay-n1co-label');
        var ppLabel = dialog.querySelector('#pay-paypal-label');

        if (n1coBtn) n1coBtn.disabled = busy;
        if (ppBtn) ppBtn.disabled = busy;

        if (busy) {
            if (n1coLabel) n1coLabel.textContent = t('cart.processing');
            if (ppLabel) ppLabel.textContent = t('cart.processing');
        } else {
            var totalFormatted = formatUsd(getTotalCents());
            if (n1coLabel) n1coLabel.textContent = t('cart.payCardBtn', { amount: totalFormatted });
            if (ppLabel) ppLabel.textContent = t('cart.payPaypalBtn', { amount: totalFormatted });
        }
    }

    function validateBuyerForm(dialog) {
        var nameInput = dialog.querySelector('#buyer-name');
        var emailInput = dialog.querySelector('#buyer-email');
        var phoneInput = dialog.querySelector('#buyer-phone');
        var legalCheck = dialog.querySelector('#checkout-legal-check');

        var name = nameInput ? nameInput.value.trim() : '';
        var email = emailInput ? emailInput.value.trim() : '';
        var phone = phoneInput ? phoneInput.value.trim() : '';

        if (name.length < 2) {
            showCheckoutError(dialog, t('cart.invalidName'));
            if (nameInput) nameInput.focus();
            return null;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showCheckoutError(dialog, t('cart.invalidEmail'));
            if (emailInput) emailInput.focus();
            return null;
        }
        if (!legalCheck || !legalCheck.checked) {
            showCheckoutError(dialog, t('cart.invalidLegal'));
            if (legalCheck) legalCheck.focus();
            return null;
        }
        showCheckoutError(dialog, '');
        return { name: name, email: email, phone: phone };
    }

    function startHostedCheckout(dialog, gateway) {
        if (isSubmitting) return;
        var items = readCart();
        if (items.length === 0) {
            setView('items');
            return;
        }

        var buyer = validateBuyerForm(dialog);
        if (!buyer) return;

        var apiBase = checkoutCfg.API_BASE || 'https://checkout.languages4ever.com/api/checkout';
        var endpoint = apiBase.replace(/\/+$/, '') + '/' + encodeURIComponent(gateway) + '/create';

        setButtonsBusy(dialog, true);

        fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                items: items.map(function (entry) { return { id: entry.id, qty: entry.qty }; }),
                buyer: buyer,
                paymentMethod: gateway,
                lang: getLang(),
                returnUrl: window.location.origin + window.location.pathname
            })
        })
            .then(function (res) {
                if (!res.ok) {
                    throw new Error('HTTP ' + res.status);
                }
                return res.json();
            })
            .then(function (data) {
                var redirectUrl = data && (data.checkoutUrl || data.approvalUrl || data.redirectUrl);
                if (redirectUrl && /^https:\/\//i.test(redirectUrl)) {
                    window.location.href = redirectUrl;
                    return;
                }
                throw new Error('Missing redirect URL');
            })
            .catch(function () {
                setButtonsBusy(dialog, false);
                showCheckoutError(dialog, t('cart.networkError'));
            });
    }

    function pollOrderStatus(orderId) {
        var apiBase = (checkoutCfg.API_BASE || 'https://checkout.languages4ever.com/api/checkout').replace(/\/+$/, '');
        var maxAttempts = Number(checkoutCfg.POLL_ATTEMPTS) || 5;
        var intervalMs = Number(checkoutCfg.POLL_INTERVAL_MS) || 2000;
        var attempt = 0;

        lastStatusState = { kind: 'verifying', orderId: orderId };
        openCart('status');

        function checkOnce() {
            attempt += 1;
            fetch(apiBase + '/status?order=' + encodeURIComponent(orderId), { method: 'GET' })
                .then(function (res) {
                    if (!res.ok) throw new Error('HTTP ' + res.status);
                    return res.json();
                })
                .then(function (data) {
                    var status = String((data && data.status) || '').toLowerCase();
                    if (status === 'paid' || status === 'approved' || status === 'completed') {
                        lastStatusState = {
                            kind: 'success',
                            orderId: (data && data.orderId) || orderId,
                            method: data && data.method,
                            totalCents: data && data.totalCents,
                            email: data && data.maskedEmail
                        };
                        clearCart();
                        setView('status');
                        return;
                    }
                    if (status === 'cancelled' || status === 'canceled') {
                        lastStatusState = { kind: 'cancelled', orderId: orderId };
                        setView('status');
                        return;
                    }
                    if (status === 'failed' || status === 'declined') {
                        lastStatusState = { kind: 'error', orderId: orderId };
                        setView('status');
                        return;
                    }
                    if (attempt < maxAttempts) {
                        window.setTimeout(checkOnce, intervalMs);
                    } else {
                        lastStatusState = { kind: 'pending', orderId: orderId };
                        setView('status');
                    }
                })
                .catch(function () {
                    if (attempt < maxAttempts) {
                        window.setTimeout(checkOnce, intervalMs);
                    } else {
                        lastStatusState = { kind: 'pending', orderId: orderId };
                        setView('status');
                    }
                });
        }

        checkOnce();
    }

    function handleReturnParams() {
        var params;
        try {
            params = new URLSearchParams(window.location.search);
        } catch (e) {
            return;
        }

        var paymentState = params.get('payment');
        var orderId = params.get('order');
        var openParam = params.get('openCart');

        if (paymentState === 'return' && orderId) {
            pollOrderStatus(orderId);
        } else if (paymentState === 'cancel') {
            lastStatusState = { kind: 'cancelled', orderId: orderId || '' };
            openCart('status');
        } else if (openParam === '1') {
            openCart('items');
        } else {
            return;
        }

        if (window.history && window.history.replaceState) {
            params.delete('payment');
            params.delete('order');
            params.delete('openCart');
            var nextQuery = params.toString();
            var nextUrl = window.location.pathname + (nextQuery ? '?' + nextQuery : '') + window.location.hash;
            window.history.replaceState({}, '', nextUrl);
        }
    }

    function openCart(initialView) {
        var dialog = ensureModal();
        setView(initialView || 'items');
        if (!dialog.open) {
            dialog.showModal();
        }
        if (window.L4E_LAYOUT && window.L4E_LAYOUT.syncBackgroundScrollLock) {
            window.L4E_LAYOUT.syncBackgroundScrollLock();
        }
    }

    function closeCart() {
        var dialog = document.getElementById('cart-modal');
        if (dialog && dialog.open) {
            dialog.close();
        }
    }

    document.addEventListener('click', function (event) {
        var trigger = event.target.closest('[data-open-cart]');
        if (!trigger) return;
        event.preventDefault();
        openCart('items');
    });

    window.addEventListener('storage', function (event) {
        if (event.key === storageKey) {
            var items = readCart();
            updateBadges(items);
            var modal = document.getElementById('cart-modal');
            if (modal && modal.open) {
                renderActiveView();
            }
        }
    });

    window.addEventListener('l4e:langchange', function () {
        var modal = document.getElementById('cart-modal');
        if (modal) {
            renderActiveView();
        }
    });

    window.L4E_CART = {
        addItem: addItem,
        updateQty: updateQty,
        removeItem: removeItem,
        clear: clearCart,
        getItems: readCart,
        getCount: getCount,
        getTotalCents: getTotalCents,
        open: openCart,
        close: closeCart
    };

    document.addEventListener('DOMContentLoaded', function () {
        ensureModal();
        updateBadges(readCart());
        handleReturnParams();
    });
})();
