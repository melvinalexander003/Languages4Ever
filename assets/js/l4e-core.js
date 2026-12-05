// assets/js/l4e-core.js
document.addEventListener('DOMContentLoaded', () => {
    const WHATSAPP_NUMBER = '50379209202';

    const I18N = {
        es: {
            nav: {
                inicio: 'Inicio',
                ingles: 'Inglés',
                frances: 'Francés',
                espanol: 'Español',
                app: 'L4Ever App',
                tienda: 'Tienda',
                test: 'Prueba de nivelación'
            },
            subtitles: {
                inicio: 'Inicio',
                tienda: 'Tienda',
                test: 'Test de Nivel',
                app: 'L4Ever App'
            },
            demoBtn: 'Agendar Clase Demo Gratis',
            langLabel: 'Idioma:',
            footerExplore: 'Explorar'
        },
        en: {
            nav: {
                inicio: 'Home',
                ingles: 'English',
                frances: 'French',
                espanol: 'Spanish',
                app: 'L4Ever App',
                tienda: 'Store',
                test: 'Placement Test'
            },
            subtitles: {
                inicio: 'Home',
                tienda: 'Store',
                test: 'Level Test',
                app: 'L4Ever App'
            },
            demoBtn: 'Book a Free Demo Class',
            langLabel: 'Language:',
            footerExplore: 'Explore'
        },
        fr: {
            nav: {
                inicio: 'Accueil',
                ingles: 'Anglais',
                frances: 'Français',
                espanol: 'Espagnol',
                app: 'L4Ever App',
                tienda: 'Boutique',
                test: 'Test de niveau'
            },
            subtitles: {
                inicio: 'Accueil',
                tienda: 'Boutique',
                test: 'Test de Niveau',
                app: 'L4Ever App'
            },
            demoBtn: 'Réserver un Cours Démo Gratuit',
            langLabel: 'Langue :',
            footerExplore: 'Explorer'
        }
    };

    function escapeHTML(str) {
        return String(str).replace(/[&<>"']/g, m => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
        }[m]));
    }

    // 1. Selector de idioma global (ES / EN / FR)
    function getSavedLang() {
        try {
            const saved = localStorage.getItem('l4e_lang');
            return I18N[saved] ? saved : 'es';
        } catch {
            return 'es';
        }
    }

    function applyLanguage(lang) {
        const dict = I18N[lang] || I18N.es;
        try { localStorage.setItem('l4e_lang', lang); } catch {}
        document.documentElement.lang = lang;

        document.querySelectorAll('[data-i18n-nav]').forEach(el => {
            const key = el.dataset.i18nNav;
            if (dict.nav[key]) el.textContent = dict.nav[key];
        });

        const subtitleEl = document.getElementById('header-subtitle');
        if (subtitleEl && subtitleEl.dataset.subtitleKey) {
            const subKey = subtitleEl.dataset.subtitleKey;
            if (dict.subtitles[subKey]) {
                subtitleEl.textContent = dict.subtitles[subKey];
            }
        }

        document.querySelectorAll('[data-i18n-demo]').forEach(el => {
            el.textContent = dict.demoBtn;
        });

        document.querySelectorAll('[data-i18n-lang-label]').forEach(el => {
            el.textContent = dict.langLabel;
        });

        const footerExploreEl = document.getElementById('footer-explore-title');
        if (footerExploreEl) footerExploreEl.textContent = dict.footerExplore;

        document.querySelectorAll('[data-set-lang]').forEach(btn => {
            const isCurrent = btn.dataset.setLang === lang;
            btn.classList.toggle('bg-brand-600', isCurrent);
            btn.classList.toggle('text-white', isCurrent);
            btn.classList.toggle('font-bold', isCurrent);
            btn.classList.toggle('text-slate-600', !isCurrent && !btn.dataset.darkLang);
            btn.classList.toggle('text-slate-300', !isCurrent && Boolean(btn.dataset.darkLang));
        });

        window.dispatchEvent(new CustomEvent('l4e:languagechange', { detail: { lang } }));
    }

    document.querySelectorAll('[data-set-lang]').forEach(btn => {
        btn.addEventListener('click', () => applyLanguage(btn.dataset.setLang));
    });
    applyLanguage(getSavedLang());

    // 2. Modal del carrito compartido en todas las páginas
    if (!document.getElementById('cart-modal')) {
        document.body.insertAdjacentHTML('beforeend', `
            <dialog id="cart-modal" class="p-0 m-auto bg-transparent border-0 max-w-lg w-[calc(100%-2rem)] rounded-3xl shadow-2xl">
                <div class="bg-white rounded-3xl w-full max-h-[85dvh] flex flex-col overflow-hidden border border-slate-200">
                    <div class="bg-slate-900 text-white p-5 flex items-center justify-between flex-shrink-0">
                        <div class="flex items-center gap-2.5">
                            <i class="fa-solid fa-bag-shopping text-brand-400"></i>
                            <h3 class="font-display font-bold text-lg">Tu Carrito Académico</h3>
                        </div>
                        <button type="button" data-close-dialog="cart-modal" class="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white" aria-label="Cerrar">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>
                    <div id="cart-items-container" class="p-6 overflow-y-auto space-y-3 flex-1 min-h-0 text-sm"></div>
                    <div class="p-5 bg-slate-50 border-t border-slate-200 space-y-3 flex-shrink-0">
                        <div class="flex items-center justify-between font-bold text-slate-900">
                            <span>Total Estimado:</span>
                            <span id="cart-total-price" class="text-xl text-brand-600">$0.00 USD</span>
                        </div>
                        <div class="flex flex-col sm:flex-row gap-2">
                            <a href="tienda.html" class="sm:flex-1 py-3 px-4 rounded-xl bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-bold text-xs sm:text-sm text-center transition-colors">
                                Ir a la Tienda
                            </a>
                            <button type="button" id="checkout-whatsapp-btn" disabled class="sm:flex-1 py-3 px-4 rounded-xl bg-brand-600 disabled:bg-slate-300 hover:bg-brand-700 text-white font-bold text-xs sm:text-sm transition-colors flex items-center justify-center gap-2">
                                <i class="fa-brands fa-whatsapp text-base"></i>
                                <span>Finalizar por WhatsApp</span>
                            </button>
                        </div>
                    </div>
                </div>
            </dialog>
        `);
    }

    const cartModal = document.getElementById('cart-modal');

    function getCart() {
        try { return JSON.parse(localStorage.getItem('l4e_cart') || '[]'); } catch { return []; }
    }

    function saveCart(cart) {
        try { localStorage.setItem('l4e_cart', JSON.stringify(cart)); } catch {}
    }

    function updateCartUI() {
        const cart = getCart();
        const count = cart.reduce((acc, item) => acc + (item.qty || 1), 0);
        const total = cart.reduce((acc, item) => acc + (parseFloat(item.price || 0) * (item.qty || 1)), 0);

        ['cart-badge', 'mobile-cart-badge'].forEach(id => {
            const badge = document.getElementById(id);
            if (badge) badge.textContent = count;
        });

        const totalEl = document.getElementById('cart-total-price');
        if (totalEl) totalEl.textContent = `$${total.toFixed(2)} USD`;

        const checkoutBtn = document.getElementById('checkout-whatsapp-btn');
        if (checkoutBtn) checkoutBtn.disabled = cart.length === 0;

        const container = document.getElementById('cart-items-container');
        if (!container) return;

        if (cart.length === 0) {
            container.innerHTML = '<p class="text-slate-500 text-center py-6">Tu carrito está vacío. Agrega guías, simuladores o kits desde la Tienda Académica.</p>';
            return;
        }

        container.innerHTML = cart.map((item, idx) => {
            const price = parseFloat(item.price || 0);
            const qty = item.qty || 1;
            return `
                <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
                    <div>
                        <h4 class="font-bold text-slate-900 text-xs sm:text-sm">${escapeHTML(item.name)}</h4>
                        <span class="text-xs text-slate-500">$${price.toFixed(2)} c/u × ${qty}</span>
                    </div>
                    <div class="flex items-center gap-2">
                        <span class="font-extrabold text-slate-900 text-sm">$${(price * qty).toFixed(2)}</span>
                        <button type="button" data-remove-cart="${idx}" class="w-7 h-7 rounded-lg bg-rose-100 text-rose-700 hover:bg-rose-200 flex items-center justify-center text-xs" title="Eliminar">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </div>
                </div>
            `;
        }).join('');

        container.querySelectorAll('[data-remove-cart]').forEach(btn => {
            btn.addEventListener('click', () => {
                const updated = getCart();
                updated.splice(Number(btn.dataset.removeCart), 1);
                saveCart(updated);
                updateCartUI();
            });
        });
    }

    window.L4ECart = {
        get: getCart,
        updateUI: updateCartUI,
        open: () => { updateCartUI(); cartModal?.showModal(); },
        add: (product) => {
            const cart = getCart();
            const existing = cart.find(i => i.id === product.id);
            if (existing) existing.qty = (existing.qty || 1) + (product.qty || 1);
            else cart.push({ id: product.id, name: product.name, price: parseFloat(product.price), qty: product.qty || 1 });
            saveCart(cart);
            updateCartUI();
        }
    };

    updateCartUI();
    window.addEventListener('storage', updateCartUI);

    ['open-cart-btn', 'mobile-cart-btn', 'header-cart-link'].forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        el.addEventListener('click', e => {
            e.preventDefault();
            window.L4ECart.open();
        });
    });

    document.getElementById('checkout-whatsapp-btn')?.addEventListener('click', () => {
        const cart = getCart();
        if (!cart.length) return;
        const total = cart.reduce((acc, i) => acc + parseFloat(i.price || 0) * (i.qty || 1), 0);
        let text = '¡Hola Languages4Ever! Deseo realizar el siguiente pedido de la Tienda Académica:\n\n';
        cart.forEach(i => {
            text += `• ${i.qty || 1}x ${i.name} — $${(parseFloat(i.price || 0) * (i.qty || 1)).toFixed(2)} USD\n`;
        });
        text += `\n💳 *Total:* $${total.toFixed(2)} USD`;
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    });

    // 3. Navegación Móvil y PC (Menú, Ocultar Barra y Submenús)
    const headerInner = document.getElementById('header-inner');
    const headerPart1 = document.getElementById('header-part-1');
    const headerRightCol = document.getElementById('header-right-col');
    const headerPart2 = document.getElementById('header-part-2');
    const headerPart3 = document.getElementById('header-part-3');
    const subNavScroll = document.getElementById('sub-nav-scroll');

    const mobileHeaderControls = document.getElementById('mobile-header-controls');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenuIcon = document.getElementById('mobile-menu-icon');
    const mobileToggleBarBtn = document.getElementById('mobile-toggle-bar-btn');
    const mobileToggleBarIcon = document.getElementById('mobile-toggle-bar-icon');
    const mobileCollapsedMenuBar = document.getElementById('mobile-collapsed-menu-bar');
    const mobileMenu = document.getElementById('mobile-menu');

    const pcDropdownBtn = document.getElementById('pc-dropdown-btn');
    const pcDropdownIcon = document.getElementById('pc-dropdown-icon');
    const pcToggleBarBtn = document.getElementById('pc-toggle-bar-btn');
    const pcToggleBarIcon = document.getElementById('pc-toggle-bar-icon');
    const customDropdown = document.getElementById('custom-dropdown');
    const closeDropdownBtn = document.getElementById('close-dropdown-btn');

    const sectionLinks = document.querySelectorAll('.section-link');
    const sections = document.querySelectorAll('section');

    let isMobileMenuOpen = false;
    let isMobileBarHidden = false;
    let isPcBarHidden = false;

    function syncMobileHeaderUI() {
        if (mobileMenu) {
            mobileMenu.classList.toggle('hidden', !isMobileMenuOpen);
        }
        if (mobileMenuIcon) {
            mobileMenuIcon.classList.toggle('fa-bars', !isMobileMenuOpen);
            mobileMenuIcon.classList.toggle('fa-xmark', isMobileMenuOpen);
        }
        if (mobileMenuBtn) {
            mobileMenuBtn.title = isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú';
            mobileMenuBtn.setAttribute('aria-label', isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú');
        }

        // Ocultar barra superior móvil (deja solo submenús + controles)
        if (headerPart1) {
            headerPart1.classList.toggle('max-lg:hidden', isMobileBarHidden);
        }
        if (mobileHeaderControls) {
            mobileHeaderControls.classList.toggle('h-24', !isMobileBarHidden);
            mobileHeaderControls.classList.toggle('sm:h-28', !isMobileBarHidden);
            mobileHeaderControls.classList.toggle('h-16', isMobileBarHidden);
        }
        if (mobileToggleBarIcon) {
            mobileToggleBarIcon.classList.toggle('fa-eye-slash', !isMobileBarHidden);
            mobileToggleBarIcon.classList.toggle('fa-eye', isMobileBarHidden);
        }
        if (mobileToggleBarBtn) {
            mobileToggleBarBtn.title = isMobileBarHidden ? 'Mostrar barra superior' : 'Ocultar barra superior';
            mobileToggleBarBtn.setAttribute('aria-label', isMobileBarHidden ? 'Mostrar barra superior' : 'Ocultar barra superior');
        }

        // El submenú interno (#header-part-3) se oculta en móvil únicamente cuando el menú está abierto
        if (headerPart3) {
            headerPart3.classList.toggle('max-lg:hidden', isMobileMenuOpen);
            headerPart3.classList.toggle('max-lg:h-16', isMobileBarHidden && !isMobileMenuOpen);
            headerPart3.classList.toggle('max-lg:flex', isMobileBarHidden && !isMobileMenuOpen);
            headerPart3.classList.toggle('max-lg:items-center', isMobileBarHidden && !isMobileMenuOpen);
        }
        if (subNavScroll) {
            subNavScroll.classList.toggle('max-lg:pr-24', isMobileBarHidden);
        }
        if (mobileCollapsedMenuBar) {
            mobileCollapsedMenuBar.classList.toggle('hidden', !(isMobileBarHidden && isMobileMenuOpen));
        }
    }

    mobileMenuBtn?.addEventListener('click', () => {
        isMobileMenuOpen = !isMobileMenuOpen;
        syncMobileHeaderUI();
    });

    mobileToggleBarBtn?.addEventListener('click', () => {
        isMobileBarHidden = !isMobileBarHidden;
        syncMobileHeaderUI();
    });

    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => {
            isMobileMenuOpen = false;
            syncMobileHeaderUI();
        });
    });

    function setDropdownState(isOpen) {
        if (!customDropdown) return;
        customDropdown.classList.toggle('hidden', !isOpen);
        if (pcDropdownIcon) {
            pcDropdownIcon.classList.toggle('fa-bars', !isOpen);
            pcDropdownIcon.classList.toggle('fa-xmark', isOpen);
        }
        if (pcDropdownBtn) {
            pcDropdownBtn.title = isOpen ? 'Cerrar menú' : 'Abrir menú';
            pcDropdownBtn.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
        }
    }

    pcDropdownBtn?.addEventListener('click', () => {
        const willOpen = customDropdown?.classList.contains('hidden');
        setDropdownState(Boolean(willOpen));
    });

    closeDropdownBtn?.addEventListener('click', () => setDropdownState(false));

    document.querySelectorAll('.dropdown-link').forEach(link => {
        link.addEventListener('click', () => setDropdownState(false));
    });

    function syncSectionScrollMargin() {
        const useCollapsedOffset = isPcBarHidden && window.innerWidth >= 1024;
        sections.forEach(sec => {
            sec.style.scrollMarginTop = useCollapsedOffset ? '5px' : '';
        });
    }
    window.addEventListener('resize', syncSectionScrollMargin, { passive: true });

    pcToggleBarBtn?.addEventListener('click', () => {
        isPcBarHidden = !isPcBarHidden;
        headerPart1?.classList.toggle('lg:hidden', isPcBarHidden);
        headerPart2?.classList.toggle('lg:hidden', isPcBarHidden);
        headerInner?.classList.toggle('lg:grid', !isPcBarHidden);
        headerInner?.classList.toggle('lg:grid-cols-[auto_1fr]', !isPcBarHidden);
        headerRightCol?.classList.toggle('lg:h-[117px]', !isPcBarHidden);
        headerRightCol?.classList.toggle('lg:pt-[44px]', !isPcBarHidden);
        headerRightCol?.classList.toggle('lg:pb-[25px]', !isPcBarHidden);
        headerRightCol?.classList.toggle('lg:justify-between', !isPcBarHidden);
        headerRightCol?.classList.toggle('lg:h-9', isPcBarHidden);
        headerRightCol?.classList.toggle('lg:justify-center', isPcBarHidden);
        headerRightCol?.classList.toggle('lg:mx-auto', isPcBarHidden);
        syncSectionScrollMargin();

        if (pcToggleBarIcon) {
            pcToggleBarIcon.classList.toggle('fa-eye-slash', !isPcBarHidden);
            pcToggleBarIcon.classList.toggle('fa-eye', isPcBarHidden);
        }
        if (pcToggleBarBtn) {
            pcToggleBarBtn.title = isPcBarHidden ? 'Mostrar barra superior' : 'Ocultar barra superior';
            pcToggleBarBtn.setAttribute('aria-label', isPcBarHidden ? 'Mostrar barra superior' : 'Ocultar barra superior');
        }
    });

    // 4. Scroll-Spy universal para cualquier submenú interno
    let lastActiveSection = '';

    function updateSubNav(sectionId) {
        sectionLinks.forEach(link => {
            const isCurrent = link.dataset.section === sectionId;
            link.classList.toggle('text-brand-600', isCurrent);
            link.classList.toggle('font-bold', isCurrent);
        });

        if (!subNavScroll || !sectionId) return;
        const activeLink = subNavScroll.querySelector(`.section-link[data-section="${sectionId}"]`);
        if (!activeLink) return;

        const linkCenter = activeLink.offsetLeft + (activeLink.offsetWidth / 2);
        const targetLeft = linkCenter - (subNavScroll.clientWidth / 2);
        subNavScroll.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }

    sectionLinks.forEach(link => {
        link.addEventListener('click', () => {
            link.blur();
            const sec = link.dataset.section;
            lastActiveSection = sec;
            updateSubNav(sec);
        });
    });

    document.querySelectorAll('footer a').forEach(link => {
        link.addEventListener('click', () => link.blur());
    });

    window.addEventListener('scroll', () => {
        if (!sectionLinks.length) return;
        const scrollY = window.scrollY;
        let currentSection = '';
        const offsetThreshold = window.innerWidth >= 1024 ? 180 : 160;

        sections.forEach(section => {
            const id = section.getAttribute('id');
            if (!id) return;
            const top = section.offsetTop - offsetThreshold;
            if (scrollY >= top && scrollY < top + section.offsetHeight) {
                currentSection = id;
            }
        });

        if (currentSection && currentSection !== lastActiveSection) {
            lastActiveSection = currentSection;
            updateSubNav(currentSection);
        } else if (!currentSection && lastActiveSection) {
            lastActiveSection = '';
            sectionLinks.forEach(link => link.classList.remove('text-brand-600', 'font-bold'));
        }
    }, { passive: true });

    // 5. Modal informativo compartido (Términos, Privacidad y MCER)
    const infoModal = document.getElementById('info-modal');

    function switchModalTab(tab) {
        ['terms', 'privacy', 'mcer'].forEach(key => {
            const content = document.getElementById(`modal-content-${key}`);
            const btn = document.getElementById(`tab-btn-${key}`);
            if (!content || !btn) return;

            const isActive = key === tab;
            content.classList.toggle('hidden', !isActive);
            btn.classList.toggle('border-brand-600', isActive);
            btn.classList.toggle('text-brand-600', isActive);
            btn.classList.toggle('bg-white', isActive);
            btn.classList.toggle('border-transparent', !isActive);
            btn.classList.toggle('text-slate-600', !isActive);
        });
    }

    function openModal(tab = 'terms') {
        if (!infoModal) return;
        if (!infoModal.open) infoModal.showModal();
        switchModalTab(tab);
    }

    document.querySelectorAll('[data-modal]').forEach(trigger => {
        trigger.addEventListener('click', event => {
            event.preventDefault();
            openModal(trigger.dataset.modal);
        });
    });

    document.querySelectorAll('[data-modal-tab]').forEach(tabBtn => {
        tabBtn.addEventListener('click', () => switchModalTab(tabBtn.dataset.modalTab));
    });

    document.querySelectorAll('[data-close-modal]').forEach(closeBtn => {
        closeBtn.addEventListener('click', () => infoModal?.close());
    });

    document.querySelectorAll('[data-close-dialog]').forEach(btn => {
        btn.addEventListener('click', () => {
            document.getElementById(btn.dataset.closeDialog)?.close();
        });
    });

    document.querySelectorAll('dialog').forEach(dlg => {
        dlg.addEventListener('click', event => {
            if (event.target === dlg) dlg.close();
        });
    });
});