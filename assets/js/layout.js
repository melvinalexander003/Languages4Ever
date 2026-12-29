(function () {
    var cfg = window.L4E_CONFIG || {};
    var page = window.L4E_PAGE || { id: 'home', logo: 'assets/img/logos/logo.webp', subtitleKey: 'subtitles.home', sections: [] };
    var routes = cfg.ROUTES || {};
    var assets = cfg.ASSETS || {};
    var social = cfg.SOCIAL || {};
    var appUrl = cfg.APP_URL || routes.app || '/app/';

    var navItems = [
        { id: 'home', href: routes.home || 'index.html', key: 'nav.home' },
        { id: 'english', href: routes.english || 'english.html', key: 'nav.english' },
        { id: 'spanish', href: routes.spanish || 'spanish.html', key: 'nav.spanish' },
        { id: 'french', href: routes.french || 'french.html', key: 'nav.french' },
        { id: 'app', href: appUrl, key: 'nav.app' },
        { id: 'store', href: routes.store || 'store.html', key: 'nav.store' },
        { id: 'test', href: routes.test || 'test.html', key: 'nav.test' }
    ];

    var isMobileMenuOpen = false;
    var isDesktopDropdownOpen = false;
    var isMobileTopBarHidden = false;
    var isTopBarHidden = false;
    var isBackgroundLocked = false;
    var lockedTouchStartY = 0;
    var lastActiveSection = '';
    var SCROLL_LOCK_KEYS = { ArrowUp: true, ArrowDown: true, PageUp: true, PageDown: true, Home: true, End: true, ' ': true };

    function t(key, params) {
        return window.L4E_I18N && window.L4E_I18N.t ? window.L4E_I18N.t(key, params) : key;
    }

    function getCurrentLang() {
        return window.L4E_I18N && window.L4E_I18N.getLang ? window.L4E_I18N.getLang() : 'en';
    }

    function buildWhatsappUrl() {
        var msgKey = page.whatsappTextKey || 'whatsapp.defaultMessage';
        var msg = t(msgKey);
        return 'https://wa.me/' + (cfg.WHATSAPP_NUMBER || '50372176328') + '?text=' + encodeURIComponent(msg);
    }

    function isCartOverlayOpen() {
        var cartOverlay = document.querySelector('#cart-modal, #cart-drawer, [data-cart-modal]');
        if (!cartOverlay) return false;
        if (cartOverlay.tagName === 'DIALOG') return Boolean(cartOverlay.open);
        return !cartOverlay.classList.contains('hidden');
    }

    function isInfoModalOpen() {
        var infoModal = document.getElementById('info-modal');
        return Boolean(infoModal && infoModal.open);
    }

    function getAllowedScrollContainer(target) {
        if (!(target instanceof Element)) return null;
        var candidates = [
            target.closest('#info-modal .overflow-y-auto'),
            target.closest('#mobile-menu'),
            target.closest('#custom-dropdown'),
            target.closest('#cart-modal .overflow-y-auto, #cart-drawer .overflow-y-auto, [data-cart-modal] .overflow-y-auto')
        ];
        for (var i = 0; i < candidates.length; i++) {
            var container = candidates[i];
            if (container && container.scrollHeight > container.clientHeight + 1) {
                return container;
            }
        }
        return null;
    }

    function handleLockedTouchStart(event) {
        if (event.touches && event.touches.length === 1) {
            lockedTouchStartY = event.touches[0].clientY;
        }
    }

    function preventBackgroundScroll(event) {
        if (!isBackgroundLocked) return;
        var container = getAllowedScrollContainer(event.target);
        if (!container) {
            event.preventDefault();
            return;
        }
        var deltaY = 0;
        if (event.type === 'wheel') {
            deltaY = event.deltaY;
        } else if (event.type === 'touchmove' && event.touches && event.touches.length === 1) {
            deltaY = lockedTouchStartY - event.touches[0].clientY;
        }
        var atTop = container.scrollTop <= 0;
        var atBottom = container.scrollTop + container.clientHeight >= container.scrollHeight - 1;
        if ((deltaY < 0 && atTop) || (deltaY > 0 && atBottom)) {
            event.preventDefault();
        }
    }

    function preventBackgroundScrollKeys(event) {
        if (!isBackgroundLocked || !SCROLL_LOCK_KEYS[event.key]) return;
        var target = event.target;
        if (target instanceof Element) {
            if (target.closest('input, textarea, select, [contenteditable="true"]')) return;
            if (event.key === ' ' && target.closest('button, a, summary')) return;
            if (getAllowedScrollContainer(target)) return;
        }
        event.preventDefault();
    }

    function syncBackgroundScrollLock() {
        var shouldLock = isMobileMenuOpen || isDesktopDropdownOpen || isInfoModalOpen() || isCartOverlayOpen();
        var pcFloatingControls = document.getElementById('pc-floating-controls');
        if (shouldLock && !isBackgroundLocked) {
            isBackgroundLocked = true;
            var scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
            document.documentElement.classList.add('l4e-scroll-lock');
            if (scrollbarWidth > 0) {
                document.documentElement.style.paddingRight = scrollbarWidth + 'px';
                if (pcFloatingControls) {
                    pcFloatingControls.style.marginRight = scrollbarWidth + 'px';
                }
            }
            window.addEventListener('touchstart', handleLockedTouchStart, { passive: true });
            window.addEventListener('wheel', preventBackgroundScroll, { passive: false });
            window.addEventListener('touchmove', preventBackgroundScroll, { passive: false });
            window.addEventListener('keydown', preventBackgroundScrollKeys, { passive: false });
        } else if (!shouldLock && isBackgroundLocked) {
            isBackgroundLocked = false;
            document.documentElement.classList.remove('l4e-scroll-lock');
            document.documentElement.style.paddingRight = '';
            if (pcFloatingControls) {
                pcFloatingControls.style.marginRight = '';
            }
            window.removeEventListener('touchstart', handleLockedTouchStart);
            window.removeEventListener('wheel', preventBackgroundScroll);
            window.removeEventListener('touchmove', preventBackgroundScroll);
            window.removeEventListener('keydown', preventBackgroundScrollKeys);
        }
    }

    function syncHeaderSpacer() {
        var mainHeader = document.getElementById('main-header');
        var spacer = document.getElementById('l4e-header-spacer');
        if (mainHeader && spacer) {
            spacer.style.height = mainHeader.offsetHeight + 'px';
        }
    }

    function syncHeaderWithFooter() {
        var mainHeader = document.getElementById('main-header');
        var pageFooter = document.getElementById('site-footer') || document.querySelector('footer');
        var mobileRestoreBarBtn = document.getElementById('mobile-restore-bar-btn');
        var pcFloatingControls = document.getElementById('pc-floating-controls');
        if (!mainHeader || !pageFooter) return;
        if (isMobileMenuOpen || isDesktopDropdownOpen) {
            mainHeader.style.transform = '';
            if (mobileRestoreBarBtn) mobileRestoreBarBtn.style.transform = '';
            if (pcFloatingControls) pcFloatingControls.style.transform = '';
            return;
        }
        var headerHeight = mainHeader.offsetHeight;
        var footerTop = pageFooter.getBoundingClientRect().top;
        var offsetY = footerTop < headerHeight ? footerTop - headerHeight : 0;
        var transformValue = offsetY < 0 ? 'translate3d(0, ' + offsetY + 'px, 0)' : '';
        mainHeader.style.transform = transformValue;
        if (mobileRestoreBarBtn) mobileRestoreBarBtn.style.transform = transformValue;
        if (pcFloatingControls) pcFloatingControls.style.transform = transformValue;
    }

    function pushFooterBelowMobileMenu() {
        var mobileMenu = document.getElementById('mobile-menu');
        var pageFooter = document.getElementById('site-footer') || document.querySelector('footer');
        if (!mobileMenu || !pageFooter || mobileMenu.classList.contains('hidden')) return;
        var menuBottom = mobileMenu.getBoundingClientRect().bottom;
        var footerTop = pageFooter.getBoundingClientRect().top;
        var overlap = Math.ceil(menuBottom - footerTop);
        if (overlap > 0) {
            var targetScrollY = Math.max(0, window.scrollY - overlap);
            var wasLocked = isBackgroundLocked;
            if (wasLocked) {
                document.documentElement.classList.remove('l4e-scroll-lock');
            }
            document.documentElement.style.scrollBehavior = 'auto';
            window.scrollTo(0, targetScrollY);
            document.documentElement.style.scrollBehavior = '';
            if (wasLocked) {
                document.documentElement.classList.add('l4e-scroll-lock');
            }
        }
    }

    function buildLangOptionsMarkup(menuPrefix) {
        var options = [
            { code: 'es', label: 'Español', shortLabel: 'ES' },
            { code: 'en', label: 'English', shortLabel: 'EN' },
            { code: 'fr', label: 'Français', shortLabel: 'FR' }
        ];
        var active = getCurrentLang();
        return options.map(function (opt) {
            var isSelected = opt.code === active;
            var cls = isSelected
                ? 'w-full px-3 py-1.5 text-xs font-semibold text-brand-600 bg-brand-50/70 flex items-center justify-between'
                : 'w-full px-3 py-1.5 text-xs font-medium text-slate-700 [@media(hover:hover)]:hover:bg-slate-50 flex items-center justify-between';
            var codeCls = isSelected ? 'text-[10px]' : 'text-[10px] text-slate-400';
            return '<button type="button" data-set-lang="' + opt.code + '" data-lang-menu="' + menuPrefix + '" class="' + cls + '"><span>' + opt.label + '</span><span class="' + codeCls + '">' + opt.shortLabel + '</span></button>';
        }).join('');
    }

    function renderHeader() {
        var mount = document.getElementById('l4e-header');
        var logoSrc = page.logo || assets.logo || 'assets/img/logos/logo.webp';
        var subtitleKey = page.subtitleKey || ('subtitles.' + page.id);
        var sections = Array.isArray(page.sections) ? page.sections : [];
        var currentLangUpper = getCurrentLang().toUpperCase();

        var desktopNavLinks = navItems.map(function (item) {
            var isCurrent = item.id === page.id;
            var cls = isCurrent
                ? 'text-brand-600 font-bold transition-colors'
                : '[@media(hover:hover)]:hover:text-brand-600 transition-colors';
            return '<a href="' + item.href + '" class="' + cls + '" data-i18n="' + item.key + '">' + t(item.key) + '</a>';
        }).join('');

        var mobileNavLinks = navItems.map(function (item) {
            var isCurrent = item.id === page.id;
            var cls = isCurrent
                ? 'mobile-link mobile-page-link inline-flex items-center justify-center w-auto px-6 py-2.5 rounded-full whitespace-nowrap text-white font-bold bg-brand-600 shadow-sm transition-colors'
                : 'mobile-link mobile-page-link inline-flex items-center justify-center w-auto px-6 py-2.5 rounded-full whitespace-nowrap bg-transparent text-slate-700 font-medium [@media(hover:hover)]:hover:text-brand-600 transition-colors';
            return '<a href="' + item.href + '" data-nav-id="' + item.id + '" class="' + cls + '" data-i18n="' + item.key + '">' + t(item.key) + '</a>';
        }).join('');

        var dropdownLinks = navItems.map(function (item) {
            var isCurrent = item.id === page.id;
            var cls = isCurrent
                ? 'dropdown-link text-xl font-bold text-brand-400 transition-colors'
                : 'dropdown-link text-xl font-medium text-white [@media(hover:hover)]:hover:text-brand-400 transition-colors';
            return '<a href="' + item.href + '" class="' + cls + '" data-close-dropdown="true" data-i18n="' + item.key + '">' + t(item.key) + '</a>';
        }).join('');

        var subNavMarkup = '';
        if (sections.length > 0) {
            var subLinks = sections.map(function (sec) {
                var key = sec.labelKey || sec.key || '';
                return '<a href="#' + sec.id + '" class="section-link inline-flex items-center flex-shrink-0 leading-none px-3 py-1 rounded-full border border-transparent bg-transparent [@media(hover:hover)]:hover:text-brand-600 active:text-brand-600 whitespace-nowrap transition-colors" data-section="' + sec.id + '" data-i18n="' + key + '">' + t(key) + '</a>';
            }).join('');
            subNavMarkup = ''
                + '<div id="header-part-3" class="-mx-4 sm:-mx-6 lg:mx-0 lg:w-full bg-slate-50/95 lg:bg-transparent border-t border-slate-200/80 lg:border-t-0">'
                + '  <div id="sub-nav-scroll" class="relative px-4 sm:px-6 lg:px-3 w-full h-10 lg:h-auto lg:py-0.5 flex items-center gap-1 lg:gap-1 overflow-x-auto no-scrollbar text-xs lg:text-sm leading-none font-bold text-slate-700">'
                +      subLinks
                + '  </div>'
                + '</div>';
        }

        var rightColClasses = sections.length > 0
            ? 'w-full lg:max-w-[650px] xl:max-w-[740px] lg:ml-auto lg:h-[117px] lg:flex lg:flex-col lg:justify-between lg:pt-[44px] lg:pb-[20px]'
            : 'w-full lg:max-w-[650px] xl:max-w-[740px] lg:ml-auto lg:h-[117px] lg:flex lg:flex-col lg:justify-center';

        var html = ''
            + '<div id="l4e-header-spacer" aria-hidden="true"></div>'
            + '<header class="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm transition-colors duration-300" id="main-header">'
            + '  <div id="header-inner" class="w-full px-4 sm:px-6 lg:pl-5 xl:pl-8 lg:pr-12 xl:pr-14 lg:py-1.5 lg:grid lg:grid-cols-[auto_1fr] lg:items-center lg:gap-x-6 xl:gap-x-10 transition-all duration-300">'
            + '    <div id="header-part-1" class="h-24 sm:h-28 lg:h-[117px] flex items-center justify-between lg:justify-start">'
            + '      <a href="' + (routes.home || 'index.html') + '" class="flex items-center gap-2.5 text-slate-900 tracking-tight flex-shrink-0">'
            + '        <img src="' + logoSrc + '" alt="Languages4Ever" class="w-[76px] h-[76px] sm:w-[86px] sm:h-[86px] lg:w-[117px] lg:h-[117px] rounded-full object-cover border-2 border-black lg:border-transparent shadow-sm lg:shadow-none flex-shrink-0 transition-all duration-300">'
            + '        <span class="relative flex items-center text-left">'
            + '          <span class="text-2xl sm:text-[28px] font-display font-bold text-slate-900 leading-none">Languages4Ever</span>'
            + '          <span class="absolute left-0 top-full mt-1.5 text-xs sm:text-sm font-semibold text-black tracking-wide leading-none whitespace-nowrap" data-i18n="' + subtitleKey + '">' + t(subtitleKey) + '</span>'
            + '        </span>'
            + '      </a>'
            + '      <div class="flex items-center gap-2 lg:hidden">'
            + '        <button type="button" data-open-cart="true" class="relative p-2 rounded-lg text-slate-700 [@media(hover:hover)]:hover:bg-slate-100 transition-colors" data-i18n-aria="nav.cart" aria-label="' + t('nav.cart') + '">'
            + '          <i class="fa-solid fa-bag-shopping text-lg text-brand-600"></i>'
            + '          <span id="mobile-cart-badge" data-cart-badge="true" class="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-brand-600 text-white text-[10px] font-bold flex items-center justify-center">0</span>'
            + '        </button>'
            + '        <div id="mobile-menu-wrapper" class="relative flex items-center justify-center">'
            + '          <button id="mobile-menu-btn" type="button" class="w-9 h-9 flex items-center justify-center text-slate-700 [@media(hover:hover)]:hover:text-brand-600 focus:outline-none transition-colors" data-i18n-aria="nav.menuOpen" aria-label="' + t('nav.menuOpen') + '" aria-expanded="false" aria-controls="mobile-menu">'
            + '            <i id="mobile-menu-icon" class="fa-solid fa-bars text-xl"></i>'
            + '          </button>'
            + '          <div id="mobile-control-capsule" class="hidden absolute -top-1.5 -right-0.5 z-[60] w-[44px] py-1.5 px-1.5 bg-white border border-slate-200 rounded-full shadow-[0_6px_20px_rgba(15,23,42,0.12)] flex flex-col items-center gap-3">'
            + '            <button id="capsule-menu-btn" type="button" class="w-8 h-8 rounded-full bg-blue-50 text-brand-600 [@media(hover:hover)]:hover:bg-blue-100 flex items-center justify-center transition-colors focus:outline-none" data-i18n-aria="nav.menuClose" data-i18n-title="nav.menuClose" aria-label="' + t('nav.menuClose') + '" title="' + t('nav.menuClose') + '">'
            + '              <i id="capsule-menu-icon" class="fa-solid fa-bars text-sm"></i>'
            + '            </button>'
            + '            <button id="capsule-hide-btn" type="button" class="w-8 h-7 flex items-center justify-center text-slate-600 [@media(hover:hover)]:hover:text-brand-600 transition-colors focus:outline-none" data-i18n-aria="nav.hideBar" data-i18n-title="nav.hideBar" aria-label="' + t('nav.hideBar') + '" title="' + t('nav.hideBar') + '">'
            + '              <i id="capsule-hide-icon" class="fa-regular fa-eye-slash text-[17px]"></i>'
            + '            </button>'
            + '            <button id="capsule-info-btn" type="button" data-modal-tab="terms" class="w-8 h-7 flex items-center justify-center text-slate-600 [@media(hover:hover)]:hover:text-brand-600 transition-colors focus:outline-none" data-i18n-aria="nav.infoLegal" data-i18n-title="nav.infoLegal" aria-label="' + t('nav.infoLegal') + '" title="' + t('nav.infoLegal') + '">'
            + '              <i class="fa-solid fa-circle-info text-[17px]"></i>'
            + '            </button>'
            + '            <div class="relative flex items-center justify-center">'
            + '              <button id="capsule-lang-btn" type="button" class="flex items-center justify-center gap-0.5 pb-1 text-[11px] font-bold text-slate-900 [@media(hover:hover)]:hover:text-brand-600 transition-colors focus:outline-none" data-i18n-aria="nav.languageSelector" data-i18n-title="nav.languageSelector" aria-label="' + t('nav.languageSelector') + '" aria-expanded="false" title="' + t('nav.languageSelector') + '">'
            + '                <span id="capsule-lang-label">' + currentLangUpper + '</span>'
            + '                <i class="fa-solid fa-chevron-down text-[8px] text-slate-600"></i>'
            + '              </button>'
            + '              <div id="capsule-lang-menu" class="hidden absolute right-full mr-2 bottom-0 bg-white border border-slate-200 rounded-xl shadow-lg py-1 min-w-[112px] text-left z-[70]">'
            +                  buildLangOptionsMarkup('mobile')
            + '              </div>'
            + '            </div>'
            + '          </div>'
            + '        </div>'
            + '      </div>'
            + '    </div>'
            + '    <div id="header-right-col" class="' + rightColClasses + '">'
            + '      <div id="header-part-2" class="hidden lg:flex items-center w-full">'
            + '        <nav class="w-full flex items-center justify-between gap-2.5 xl:gap-4 font-bold text-xs lg:text-[13px] xl:text-sm lg:leading-none text-slate-700 whitespace-nowrap" id="desktop-nav">'
            +            desktopNavLinks
            + '        </nav>'
            + '      </div>'
            +        subNavMarkup
            + '    </div>'
            + '  </div>'
            + '</header>'
            + '<div id="mobile-menu" class="hidden lg:hidden fixed left-0 right-0 top-24 sm:top-28 bottom-0 z-40 bg-white px-5 pt-6 pb-8 flex flex-col justify-between text-center overflow-y-auto overscroll-contain">'
            + '  <div class="flex-1 flex flex-col items-center justify-center">'
            + '    <div id="mobile-nav-list" class="w-full max-w-xs mx-auto flex flex-col items-center space-y-2 select-none">'
            +        mobileNavLinks
            + '    </div>'
            + '  </div>'
            + '  <div class="w-full max-w-xs mx-auto pt-4 flex-shrink-0">'
            + '    <a href="' + buildWhatsappUrl() + '" target="_blank" rel="noopener noreferrer" data-whatsapp-link="true" class="mobile-link w-full text-center px-5 py-3.5 rounded-full bg-slate-900 hover:bg-emerald-700 text-white border border-slate-700/80 font-semibold shadow-xl transition-all duration-300 inline-flex items-center justify-center gap-2 group" data-i18n-aria="nav.whatsappCta" aria-label="' + t('nav.whatsappCta') + '">'
            + '      <i class="fa-brands fa-whatsapp text-emerald-400 text-lg group-hover:text-white transition-colors"></i>'
            + '      <span data-i18n="nav.whatsappCta">' + t('nav.whatsappCta') + '</span>'
            + '    </a>'
            + '  </div>'
            + '</div>'
            + '<button id="mobile-restore-bar-btn" type="button" class="hidden lg:hidden fixed top-1.5 right-2.5 z-[60] w-7 h-7 rounded-full bg-white/95 border border-slate-200 shadow-md text-slate-700 flex items-center justify-center transition-colors" data-i18n-aria="nav.showBar" data-i18n-title="nav.showBar" aria-label="' + t('nav.showBar') + '" title="' + t('nav.showBar') + '">'
            + '  <i class="fa-regular fa-eye text-xs"></i>'
            + '</button>'
            + '<div id="pc-floating-controls" class="hidden lg:flex fixed top-1.5 right-3 xl:right-4 z-[60] w-10 h-[117px] flex-col items-end justify-center gap-1 pointer-events-none">'
            + '  <button id="pc-dropdown-btn" type="button" class="pointer-events-auto w-[21px] h-[21px] rounded-full bg-brand-600 hover:bg-brand-700 text-white border border-white/20 text-[9px] flex items-center justify-center shadow-sm transition-all hover:scale-105" data-i18n-title="nav.menuOpen" data-i18n-aria="nav.menuOpen" title="' + t('nav.menuOpen') + '" aria-label="' + t('nav.menuOpen') + '">'
            + '    <i id="pc-dropdown-icon" class="fa-solid fa-bars"></i>'
            + '  </button>'
            + '  <button id="pc-toggle-bar-btn" type="button" class="pointer-events-auto w-[21px] h-[21px] rounded-full bg-slate-800 hover:bg-slate-700 text-white border border-white/20 text-[9px] flex items-center justify-center shadow-sm transition-all hover:scale-105" data-i18n-title="nav.hideBar" data-i18n-aria="nav.hideBar" title="' + t('nav.hideBar') + '" aria-label="' + t('nav.hideBar') + '">'
            + '    <i id="pc-toggle-bar-icon" class="fa-solid fa-eye-slash"></i>'
            + '  </button>'
            + '  <button type="button" id="header-cart-link" data-open-cart="true" class="pointer-events-auto relative w-[21px] h-[21px] rounded-full bg-amber-500 hover:bg-amber-600 text-white border border-amber-600/30 text-[9px] flex items-center justify-center shadow-sm transition-all hover:scale-105" data-i18n-title="nav.academicCart" data-i18n-aria="nav.academicCart" title="' + t('nav.academicCart') + '" aria-label="' + t('nav.academicCart') + '">'
            + '    <i class="fa-solid fa-bag-shopping"></i>'
            + '    <span id="cart-badge" data-cart-badge="true" class="absolute -top-1 -left-1 min-w-[13px] h-[13px] px-0.5 rounded-full bg-slate-900 text-white border border-white text-[8px] font-bold flex items-center justify-center leading-none">0</span>'
            + '  </button>'
            + '  <button type="button" id="pc-info-btn" data-modal-tab="terms" class="pointer-events-auto w-[21px] h-[21px] rounded-full bg-slate-700 hover:bg-brand-600 text-white border border-white/20 text-[9px] flex items-center justify-center shadow-sm transition-all hover:scale-105" data-i18n-title="nav.infoLegal" data-i18n-aria="nav.infoLegal" title="' + t('nav.infoLegal') + '" aria-label="' + t('nav.infoLegal') + '">'
            + '    <i class="fa-solid fa-circle-info"></i>'
            + '  </button>'
            + '  <div id="pc-lang-wrapper" class="relative pointer-events-auto">'
            + '    <button type="button" id="pc-lang-btn" class="w-[21px] h-[21px] rounded-full bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 text-[8px] font-extrabold flex items-center justify-center shadow-sm transition-all hover:scale-105" data-i18n-title="nav.languageSelector" data-i18n-aria="nav.languageSelector" title="' + t('nav.languageSelector') + '" aria-label="' + t('nav.languageSelector') + '" aria-expanded="false">'
            + '      <span id="pc-lang-label">' + currentLangUpper + '</span>'
            + '    </button>'
            + '    <div id="pc-lang-menu" class="hidden absolute right-full mr-2 bottom-0 bg-white border border-slate-200 rounded-xl shadow-lg py-1 min-w-[112px] text-left z-[70]">'
            +        buildLangOptionsMarkup('desktop')
            + '    </div>'
            + '  </div>'
            + '</div>'
            + '<div id="custom-dropdown" class="fixed inset-0 z-50 bg-slate-900/95 backdrop-blur-md hidden flex flex-col justify-between p-6">'
            + '  <div class="flex items-center justify-between">'
            + '    <a href="' + (routes.home || 'index.html') + '" data-close-dropdown="true" class="flex items-center gap-3 text-white font-display font-bold text-xl tracking-tight">'
            + '      <img src="' + logoSrc + '" alt="Languages4Ever" class="w-12 h-12 rounded-full object-cover border-2 border-white/20">'
            + '      <span>Languages4Ever</span>'
            + '    </a>'
            + '    <button id="close-dropdown-btn" type="button" class="lg:hidden w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors" data-i18n-title="nav.menuClose" data-i18n-aria="nav.menuClose" title="' + t('nav.menuClose') + '" aria-label="' + t('nav.menuClose') + '">'
            + '      <i class="fa-solid fa-xmark text-xl"></i>'
            + '    </button>'
            + '  </div>'
            + '  <div class="flex-1 flex flex-col items-center justify-center space-y-5 text-center py-6">'
            +      dropdownLinks
            + '  </div>'
            + '  <div class="w-full max-w-sm mx-auto">'
            + '    <a href="' + buildWhatsappUrl() + '" target="_blank" rel="noopener noreferrer" data-whatsapp-link="true" data-close-dropdown="true" class="block w-full py-3.5 px-5 rounded-xl bg-slate-900/95 hover:bg-emerald-700 text-white border border-slate-700/80 font-semibold text-center shadow-xl transition-all duration-300 backdrop-blur-md inline-flex items-center justify-center gap-2 group" data-i18n-aria="nav.whatsappCta" aria-label="' + t('nav.whatsappCta') + '">'
            + '      <i class="fa-brands fa-whatsapp text-emerald-400 text-xl group-hover:text-white transition-colors"></i>'
            + '      <span data-i18n="nav.whatsappCta">' + t('nav.whatsappCta') + '</span>'
            + '    </a>'
            + '  </div>'
            + '</div>';

        if (mount) {
            mount.innerHTML = html;
        } else {
            document.body.insertAdjacentHTML('afterbegin', html);
        }
    }

    function renderFooter() {
        var mount = document.getElementById('l4e-footer');
        var footerLogo = assets.logo || 'assets/img/logos/logo.webp';
        var sections = Array.isArray(page.sections) ? page.sections : [];

        var exploreLinks = navItems.map(function (item) {
            var isCurrent = item.id === page.id;
            var cls = isCurrent
                ? 'text-white font-semibold transition-colors'
                : 'text-slate-400 [@media(hover:hover)]:hover:text-white active:text-white transition-colors';
            return '<li><a href="' + item.href + '" class="' + cls + '" data-i18n="' + item.key + '">' + t(item.key) + '</a></li>';
        }).join('');

        var sectionLinks = sections.length > 0
            ? sections.map(function (sec) {
                var key = sec.labelKey || sec.key || '';
                return '<li><a href="#' + sec.id + '" class="text-slate-400 [@media(hover:hover)]:hover:text-white active:text-white transition-colors" data-i18n="' + key + '">' + t(key) + '</a></li>';
            }).join('')
            : ''
                + '<li><button type="button" data-modal-tab="methodology" class="text-slate-400 [@media(hover:hover)]:hover:text-white active:text-white transition-colors text-left" data-i18n="footer.methodology">' + t('footer.methodology') + '</button></li>'
                + '<li><button type="button" data-modal-tab="requirements" class="text-slate-400 [@media(hover:hover)]:hover:text-white active:text-white transition-colors text-left" data-i18n="footer.requirements">' + t('footer.requirements') + '</button></li>'
                + '<li><button type="button" data-modal-tab="faq" class="text-slate-400 [@media(hover:hover)]:hover:text-white active:text-white transition-colors text-left" data-i18n="footer.faq">' + t('footer.faq') + '</button></li>';

        var sectionHeadingKey = 'footer.sectionsTitle';
        var igUrl = social.instagram || 'https://www.instagram.com/languages4ever';
        var fbUrl = social.facebook || 'https://www.facebook.com/languages4ever';
        var ytUrl = social.youtube || 'https://www.youtube.com/@languages4ever';
        var ttUrl = social.tiktok || 'https://www.tiktok.com/@languages4ever';
        var supportEmail = cfg.SUPPORT_EMAIL || 'support@languages4ever.com';

        var html = ''
            + '<footer id="site-footer" class="bg-slate-900 text-slate-400 pt-12 pb-10 sm:pb-12 border-t border-slate-800">'
            + '  <div class="w-full px-4 sm:px-6 lg:pl-5 xl:pl-8 lg:pr-12 xl:pr-14">'
            + '    <div class="grid grid-cols-2 md:grid-cols-12 lg:grid-cols-[minmax(260px,360px)_auto_auto_auto] lg:justify-between gap-8 lg:gap-10 xl:gap-14 mb-6">'
            + '      <div class="col-span-2 md:col-span-12 lg:col-span-1">'
            + '        <a href="' + (routes.home || 'index.html') + '" class="flex items-center gap-2.5 text-2xl font-display font-bold text-white tracking-tight mb-4 whitespace-nowrap">'
            + '          <img src="' + footerLogo + '" alt="Logo Languages4Ever" class="w-14 h-14 rounded-full object-cover border-2 border-slate-700 flex-shrink-0">'
            + '          <span>Languages4Ever</span>'
            + '        </a>'
            + '        <p class="text-sm font-medium text-slate-400 max-w-sm leading-relaxed" data-i18n="footer.description">' + t('footer.description') + '</p>'
            + '        <div class="flex items-center gap-2.5 mt-5" aria-label="Social media">'
            + '          <a href="' + igUrl + '" target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram" class="w-9 h-9 rounded-full bg-slate-800 border border-slate-700 text-white [@media(hover:hover)]:hover:text-white [@media(hover:hover)]:hover:bg-pink-600/20 [@media(hover:hover)]:hover:border-pink-500/60 active:text-white flex items-center justify-center transition-all"><i class="fa-brands fa-instagram text-base"></i></a>'
            + '          <a href="' + fbUrl + '" target="_blank" rel="noopener noreferrer" aria-label="Facebook" title="Facebook" class="w-9 h-9 rounded-full bg-slate-800 border border-slate-700 text-white [@media(hover:hover)]:hover:text-white [@media(hover:hover)]:hover:bg-blue-600/20 [@media(hover:hover)]:hover:border-blue-500/60 active:text-white flex items-center justify-center transition-all"><i class="fa-brands fa-facebook-f text-sm"></i></a>'
            + '          <a href="' + ytUrl + '" target="_blank" rel="noopener noreferrer" aria-label="YouTube" title="YouTube" class="w-9 h-9 rounded-full bg-slate-800 border border-slate-700 text-white [@media(hover:hover)]:hover:text-white [@media(hover:hover)]:hover:bg-red-600/20 [@media(hover:hover)]:hover:border-red-500/60 active:text-white flex items-center justify-center transition-all"><i class="fa-brands fa-youtube text-base"></i></a>'
            + '          <a href="' + ttUrl + '" target="_blank" rel="noopener noreferrer" aria-label="TikTok" title="TikTok" class="w-9 h-9 rounded-full bg-slate-800 border border-slate-700 text-white [@media(hover:hover)]:hover:text-white [@media(hover:hover)]:hover:bg-slate-700 [@media(hover:hover)]:hover:border-slate-500 active:text-white flex items-center justify-center transition-all"><i class="fa-brands fa-tiktok text-sm"></i></a>'
            + '        </div>'
            + '      </div>'
            + '      <div class="col-span-1 md:col-span-3 lg:col-span-1">'
            + '        <h4 class="text-white font-semibold mb-4 text-sm uppercase tracking-wider" data-i18n="footer.exploreTitle">' + t('footer.exploreTitle') + '</h4>'
            + '        <ul class="space-y-2.5 text-sm font-medium whitespace-nowrap">' + exploreLinks + '</ul>'
            + '      </div>'
            + '      <div class="col-span-1 md:col-span-4 lg:col-span-1">'
            + '        <h4 class="text-white font-semibold mb-4 text-sm uppercase tracking-wider" data-i18n="' + sectionHeadingKey + '">' + t(sectionHeadingKey) + '</h4>'
            + '        <ul class="space-y-2.5 text-sm font-medium whitespace-nowrap">' + sectionLinks + '</ul>'
            + '      </div>'
            + '      <div class="col-span-2 md:col-span-5 lg:col-span-1">'
            + '        <h4 class="text-white font-semibold mb-4 text-sm uppercase tracking-wider" data-i18n="footer.contactTitle">' + t('footer.contactTitle') + '</h4>'
            + '        <ul class="space-y-3 text-sm font-medium whitespace-nowrap">'
            + '          <li class="flex items-center gap-2.5">'
            + '            <a href="' + buildWhatsappUrl() + '" target="_blank" rel="noopener noreferrer" data-whatsapp-link="true" class="flex items-center gap-2.5 text-slate-400 [@media(hover:hover)]:hover:text-emerald-400 active:text-emerald-400 transition-colors">'
            + '              <i class="fa-brands fa-whatsapp text-white text-base flex-shrink-0"></i>'
            + '              <span data-i18n="whatsapp.supportLabel">' + t('whatsapp.supportLabel') + '</span>'
            + '            </a>'
            + '          </li>'
            + '          <li class="flex items-center gap-2.5 text-slate-400">'
            + '            <a href="mailto:' + supportEmail + '" class="flex items-center gap-2.5 text-slate-400 [@media(hover:hover)]:hover:text-white transition-colors">'
            + '              <i class="fa-regular fa-envelope text-white text-base flex-shrink-0"></i>'
            + '              <span>' + supportEmail + '</span>'
            + '            </a>'
            + '          </li>'
            + '        </ul>'
            + '      </div>'
            + '    </div>'
            + '    <div class="pt-5 border-t border-slate-800 text-[11px] sm:text-xs font-medium text-slate-400 flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">'
            + '      <p class="w-full sm:w-auto l4e-footer-rights-justify" data-i18n="footer.rights">' + t('footer.rights', { year: new Date().getFullYear() }) + '</p>'
            + '      <div class="w-full sm:w-auto flex items-center flex-wrap justify-center gap-x-6 gap-y-2 whitespace-nowrap">'
            + '        <a href="#" data-modal-tab="terms" class="[@media(hover:hover)]:hover:text-white active:text-white transition-colors" data-i18n="footer.terms">' + t('footer.terms') + '</a>'
            + '        <a href="#" data-modal-tab="privacy" class="[@media(hover:hover)]:hover:text-white active:text-white transition-colors" data-i18n="footer.privacy">' + t('footer.privacy') + '</a>'
            + '      </div>'
            + '    </div>'
            + '  </div>'
            + '</footer>';

        if (mount) {
            mount.innerHTML = html;
        } else {
            document.body.insertAdjacentHTML('beforeend', html);
        }
    }

    function updateLangUI() {
        var active = getCurrentLang();
        var activeUpper = active.toUpperCase();
        var capsuleLabel = document.getElementById('capsule-lang-label');
        var pcLabel = document.getElementById('pc-lang-label');
        if (capsuleLabel) capsuleLabel.textContent = activeUpper;
        if (pcLabel) pcLabel.textContent = activeUpper;

        var langButtons = document.querySelectorAll('[data-set-lang]');
        for (var i = 0; i < langButtons.length; i++) {
            var btn = langButtons[i];
            var isSelected = btn.getAttribute('data-set-lang') === active;
            btn.classList.toggle('text-brand-600', isSelected);
            btn.classList.toggle('font-semibold', isSelected);
            btn.classList.toggle('bg-brand-50/70', isSelected);
            btn.classList.toggle('text-slate-700', !isSelected);
            btn.classList.toggle('font-medium', !isSelected);
            var codeSpan = btn.querySelectorAll('span')[1];
            if (codeSpan) {
                codeSpan.classList.toggle('text-slate-400', !isSelected);
            }
        }

        var waLinks = document.querySelectorAll('[data-whatsapp-link="true"]');
        var url = buildWhatsappUrl();
        for (var j = 0; j < waLinks.length; j++) {
            waLinks[j].setAttribute('href', url);
        }
        updateSubNavFade();
    }

    function updateSubNavFade() {
        var subNavScroll = document.getElementById('sub-nav-scroll');
        if (!subNavScroll) return;
        var maxScroll = subNavScroll.scrollWidth - subNavScroll.clientWidth;
        subNavScroll.classList.remove('sub-nav-fade-left', 'sub-nav-fade-right', 'sub-nav-fade-both');
        if (maxScroll <= 2) return;
        var atStart = subNavScroll.scrollLeft <= 2;
        var atEnd = subNavScroll.scrollLeft >= maxScroll - 2;
        if (atStart) {
            subNavScroll.classList.add('sub-nav-fade-right');
        } else if (atEnd) {
            subNavScroll.classList.add('sub-nav-fade-left');
        } else {
            subNavScroll.classList.add('sub-nav-fade-both');
        }
    }

    function setSectionLinkActive(link, isCurrent) {
        link.classList.toggle('is-active', isCurrent);
        link.classList.toggle('text-white', isCurrent);
        link.classList.toggle('bg-brand-600', isCurrent);
        link.classList.toggle('border-brand-600', isCurrent);
        link.classList.toggle('shadow-sm', isCurrent);
        link.classList.toggle('bg-transparent', !isCurrent);
        link.classList.toggle('border-transparent', !isCurrent);
        link.classList.toggle('[@media(hover:hover)]:hover:text-brand-600', !isCurrent);
        link.classList.toggle('active:text-brand-600', !isCurrent);
    }

    function updateSubNav(sectionId) {
        var subNavScroll = document.getElementById('sub-nav-scroll');
        var sectionLinks = document.querySelectorAll('.section-link');
        for (var i = 0; i < sectionLinks.length; i++) {
            var isCurrent = Boolean(sectionId) && sectionLinks[i].getAttribute('data-section') === sectionId;
            setSectionLinkActive(sectionLinks[i], isCurrent);
        }

        if (!subNavScroll || !sectionId) return;
        var activeLink = subNavScroll.querySelector('.section-link[data-section="' + sectionId + '"]');
        if (!activeLink) return;

        var maxScroll = Math.max(0, subNavScroll.scrollWidth - subNavScroll.clientWidth);
        if (maxScroll <= 2) {
            updateSubNavFade();
            return;
        }

        var linkCenter = activeLink.offsetLeft + (activeLink.offsetWidth / 2);
        var targetLeft = Math.max(0, Math.min(maxScroll, linkCenter - (subNavScroll.clientWidth / 2)));
        subNavScroll.scrollTo({ left: targetLeft, behavior: 'smooth' });
        setTimeout(updateSubNavFade, 350);
    }

    function setMobilePageLinkHighlight(activeId) {
        var links = document.querySelectorAll('.mobile-page-link');
        for (var i = 0; i < links.length; i++) {
            var link = links[i];
            var isCurrent = link.getAttribute('data-nav-id') === activeId;
            link.classList.toggle('bg-brand-600', isCurrent);
            link.classList.toggle('text-white', isCurrent);
            link.classList.toggle('font-bold', isCurrent);
            link.classList.toggle('shadow-sm', isCurrent);
            link.classList.toggle('bg-transparent', !isCurrent);
            link.classList.toggle('text-slate-700', !isCurrent);
            link.classList.toggle('font-medium', !isCurrent);
        }
    }

    function setMobileMenuState(open) {
        var mainHeader = document.getElementById('main-header');
        var mobileMenu = document.getElementById('mobile-menu');
        var headerPart3 = document.getElementById('header-part-3');
        var mobileControlCapsule = document.getElementById('mobile-control-capsule');
        var mobileMenuBtn = document.getElementById('mobile-menu-btn');
        var capsuleLangMenu = document.getElementById('capsule-lang-menu');
        var capsuleLangBtn = document.getElementById('capsule-lang-btn');

        isMobileMenuOpen = Boolean(open);
        if (mobileMenu) mobileMenu.classList.toggle('hidden', !isMobileMenuOpen);
        if (mainHeader) {
            mainHeader.classList.toggle('border-b', !isMobileMenuOpen);
            mainHeader.classList.toggle('border-slate-200', !isMobileMenuOpen);
            mainHeader.classList.toggle('shadow-sm', !isMobileMenuOpen);
            mainHeader.classList.toggle('bg-white/95', !isMobileMenuOpen);
            mainHeader.classList.toggle('bg-white', isMobileMenuOpen);
        }
        if (headerPart3) {
            headerPart3.classList.toggle('hidden', isMobileMenuOpen);
            headerPart3.classList.toggle('invisible', isMobileMenuOpen);
            headerPart3.classList.toggle('pointer-events-none', isMobileMenuOpen);
        }
        if (mobileControlCapsule) mobileControlCapsule.classList.toggle('hidden', !isMobileMenuOpen);
        var mobileMenuIcon = document.getElementById('mobile-menu-icon');
        var capsuleMenuIcon = document.getElementById('capsule-menu-icon');
        if (mobileMenuIcon) {
            mobileMenuIcon.classList.toggle('fa-bars', !isMobileMenuOpen);
            mobileMenuIcon.classList.toggle('fa-xmark', isMobileMenuOpen);
        }
        if (capsuleMenuIcon) {
            capsuleMenuIcon.classList.toggle('fa-bars', !isMobileMenuOpen);
            capsuleMenuIcon.classList.toggle('fa-xmark', isMobileMenuOpen);
        }
        if (mobileMenuBtn) {
            mobileMenuBtn.classList.toggle('invisible', isMobileMenuOpen);
            mobileMenuBtn.setAttribute('aria-expanded', String(isMobileMenuOpen));
        }

        if (isMobileMenuOpen) {
            setMobilePageLinkHighlight(page.id);
            syncHeaderWithFooter();
            pushFooterBelowMobileMenu();
        } else {
            if (capsuleLangMenu) capsuleLangMenu.classList.add('hidden');
            if (capsuleLangBtn) capsuleLangBtn.setAttribute('aria-expanded', 'false');
            updateSubNavFade();
        }
        syncBackgroundScrollLock();
        syncHeaderWithFooter();
    }

    function setDropdownState(isOpen) {
        var customDropdown = document.getElementById('custom-dropdown');
        var pcDropdownIcon = document.getElementById('pc-dropdown-icon');
        var pcDropdownBtn = document.getElementById('pc-dropdown-btn');
        if (!customDropdown) return;
        isDesktopDropdownOpen = Boolean(isOpen);
        customDropdown.classList.toggle('hidden', !isDesktopDropdownOpen);
        if (pcDropdownIcon) {
            pcDropdownIcon.classList.toggle('fa-bars', !isDesktopDropdownOpen);
            pcDropdownIcon.classList.toggle('fa-xmark', isDesktopDropdownOpen);
        }
        if (pcDropdownBtn) {
            var lbl = t(isDesktopDropdownOpen ? 'nav.menuClose' : 'nav.menuOpen');
            pcDropdownBtn.title = lbl;
            pcDropdownBtn.setAttribute('aria-label', lbl);
        }
        syncBackgroundScrollLock();
        syncHeaderWithFooter();
    }

    function syncSectionScrollMargin() {
        var headerPart1 = document.getElementById('header-part-1');
        var headerPart3 = document.getElementById('header-part-3');
        var mobileRestoreBarBtn = document.getElementById('mobile-restore-bar-btn');
        var sections = document.querySelectorAll('section[id]');
        var isDesktop = window.innerWidth >= 1024;

        if (isDesktop) {
            if (headerPart1) headerPart1.classList.remove('hidden');
            if (headerPart3) headerPart3.classList.remove('hidden', 'invisible', 'pointer-events-none', 'pr-[40px]');
            if (mobileRestoreBarBtn) mobileRestoreBarBtn.classList.add('hidden');
            if (isMobileMenuOpen) setMobileMenuState(false);
        } else if (isMobileTopBarHidden) {
            if (headerPart1) headerPart1.classList.add('hidden');
            if (headerPart3) headerPart3.classList.add('pr-[40px]');
            if (mobileRestoreBarBtn) mobileRestoreBarBtn.classList.remove('hidden');
        } else if (isMobileMenuOpen) {
            pushFooterBelowMobileMenu();
        }

        var useCollapsedOffset = (isDesktop && isTopBarHidden) || (!isDesktop && isMobileTopBarHidden);
        for (var i = 0; i < sections.length; i++) {
            sections[i].style.scrollMarginTop = useCollapsedOffset ? (isDesktop ? '56px' : '48px') : '';
        }
        syncHeaderSpacer();
        syncHeaderWithFooter();
    }

    function setMobileTopBarHidden(hidden) {
        var headerPart1 = document.getElementById('header-part-1');
        var headerPart3 = document.getElementById('header-part-3');
        var mobileRestoreBarBtn = document.getElementById('mobile-restore-bar-btn');
        isMobileTopBarHidden = Boolean(hidden);
        if (window.innerWidth < 1024) {
            if (headerPart1) headerPart1.classList.toggle('hidden', isMobileTopBarHidden);
            if (headerPart3) headerPart3.classList.toggle('pr-[40px]', isMobileTopBarHidden);
            if (mobileRestoreBarBtn) mobileRestoreBarBtn.classList.toggle('hidden', !isMobileTopBarHidden);
            if (isMobileTopBarHidden) {
                setMobileMenuState(false);
            }
            syncSectionScrollMargin();
            updateSubNavFade();
        }
    }

    function toggleDesktopTopBar() {
        var headerPart1 = document.getElementById('header-part-1');
        var headerPart2 = document.getElementById('header-part-2');
        var headerInner = document.getElementById('header-inner');
        var headerRightCol = document.getElementById('header-right-col');
        var pcToggleBarIcon = document.getElementById('pc-toggle-bar-icon');
        var pcToggleBarBtn = document.getElementById('pc-toggle-bar-btn');
        var pcFloatingControls = document.getElementById('pc-floating-controls');
        var pcLangMenu = document.getElementById('pc-lang-menu');

        isTopBarHidden = !isTopBarHidden;
        if (headerPart1) headerPart1.classList.toggle('lg:hidden', isTopBarHidden);
        if (headerPart2) headerPart2.classList.toggle('lg:hidden', isTopBarHidden);
        if (headerInner) {
            headerInner.classList.toggle('lg:grid', !isTopBarHidden);
            headerInner.classList.toggle('lg:grid-cols-[auto_1fr]', !isTopBarHidden);
        }
        if (headerRightCol) {
            headerRightCol.classList.toggle('lg:h-[117px]', !isTopBarHidden);
            headerRightCol.classList.toggle('lg:pt-[44px]', !isTopBarHidden);
            headerRightCol.classList.toggle('lg:pb-[20px]', !isTopBarHidden);
            headerRightCol.classList.toggle('lg:justify-between', !isTopBarHidden);
            headerRightCol.classList.toggle('lg:h-9', isTopBarHidden);
            headerRightCol.classList.toggle('lg:justify-center', isTopBarHidden);
            headerRightCol.classList.toggle('lg:mx-auto', isTopBarHidden);
        }
        if (pcFloatingControls) {
            pcFloatingControls.classList.toggle('w-10', !isTopBarHidden);
            pcFloatingControls.classList.toggle('h-[117px]', !isTopBarHidden);
            pcFloatingControls.classList.toggle('flex-col', !isTopBarHidden);
            pcFloatingControls.classList.toggle('items-end', !isTopBarHidden);
            pcFloatingControls.classList.toggle('w-auto', isTopBarHidden);
            pcFloatingControls.classList.toggle('h-9', isTopBarHidden);
            pcFloatingControls.classList.toggle('flex-row', isTopBarHidden);
            pcFloatingControls.classList.toggle('items-center', isTopBarHidden);
            pcFloatingControls.classList.toggle('gap-1.5', isTopBarHidden);
            pcFloatingControls.classList.toggle('gap-1', !isTopBarHidden);
        }
        if (pcLangMenu) {
            pcLangMenu.classList.toggle('right-full', !isTopBarHidden);
            pcLangMenu.classList.toggle('mr-2', !isTopBarHidden);
            pcLangMenu.classList.toggle('bottom-0', !isTopBarHidden);
            pcLangMenu.classList.toggle('right-0', isTopBarHidden);
            pcLangMenu.classList.toggle('top-full', isTopBarHidden);
            pcLangMenu.classList.toggle('mt-2', isTopBarHidden);
        }
        if (pcToggleBarIcon) {
            pcToggleBarIcon.classList.toggle('fa-eye-slash', !isTopBarHidden);
            pcToggleBarIcon.classList.toggle('fa-eye', isTopBarHidden);
        }
        if (pcToggleBarBtn) {
            var lbl = t(isTopBarHidden ? 'nav.showBar' : 'nav.hideBar');
            pcToggleBarBtn.title = lbl;
            pcToggleBarBtn.setAttribute('aria-label', lbl);
        }
        syncSectionScrollMargin();
        syncHeaderSpacer();
        updateSubNavFade();
    }

    function initScrollSpy() {
        var subNavScroll = document.getElementById('sub-nav-scroll');
        var sectionLinks = Array.prototype.slice.call(document.querySelectorAll('.section-link'));
        var sectionMap = sectionLinks.map(function (link) {
            var id = link.getAttribute('data-section');
            return { id: id, link: link, el: document.getElementById(id) };
        }).filter(function (item) {
            return Boolean(item.el);
        });

        if (subNavScroll) {
            updateSubNavFade();
            subNavScroll.addEventListener('scroll', updateSubNavFade, { passive: true });
            window.addEventListener('resize', updateSubNavFade, { passive: true });
        }

        sectionLinks.forEach(function (link) {
            link.addEventListener('click', function () {
                link.blur();
                var sec = link.getAttribute('data-section');
                lastActiveSection = sec;
                updateSubNav(sec);
            });
        });

        function handleScroll() {
            syncHeaderWithFooter();
            if (sectionMap.length === 0) return;

            var scrollY = window.scrollY;
            var currentSection = '';
            var atBottom = (window.innerHeight + scrollY) >= (document.documentElement.scrollHeight - 24);

            if (atBottom) {
                currentSection = sectionMap[sectionMap.length - 1].id;
            } else if (scrollY <= 8) {
                currentSection = sectionMap[0].id;
            } else {
                var mainHeader = document.getElementById('main-header');
                var headerHeight = mainHeader ? mainHeader.offsetHeight : 0;
                var offsetThreshold = Math.max(headerHeight + 24, window.innerWidth >= 1024 ? 160 : 140);
                for (var i = 0; i < sectionMap.length; i++) {
                    var secEl = sectionMap[i].el;
                    var top = secEl.offsetTop - offsetThreshold;
                    if (scrollY >= top) {
                        currentSection = sectionMap[i].id;
                    }
                }
                if (!currentSection) {
                    currentSection = sectionMap[0].id;
                }
            }

            if (currentSection && currentSection !== lastActiveSection) {
                lastActiveSection = currentSection;
                updateSubNav(currentSection);
            } else if (!currentSection && lastActiveSection) {
                lastActiveSection = '';
                updateSubNav('');
            }
        }

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
    }

    function initMobileNavSwipe() {
        var navList = document.getElementById('mobile-nav-list');
        var mobileMenu = document.getElementById('mobile-menu');
        if (!navList) return;

        var isSwiping = false;
        var activeSwipeLink = null;

        function findLinkByY(clientY) {
            var links = Array.prototype.slice.call(navList.querySelectorAll('.mobile-page-link'));
            if (links.length === 0) return null;
            var firstRect = links[0].getBoundingClientRect();
            var lastRect = links[links.length - 1].getBoundingClientRect();
            if (clientY < firstRect.top - 8 || clientY > lastRect.bottom + 8) {
                return null;
            }
            var closest = null;
            var closestDist = Infinity;
            for (var i = 0; i < links.length; i++) {
                var rect = links[i].getBoundingClientRect();
                if (clientY >= rect.top && clientY <= rect.bottom) {
                    return links[i];
                }
                var center = (rect.top + rect.bottom) / 2;
                var dist = Math.abs(clientY - center);
                if (dist < closestDist) {
                    closestDist = dist;
                    closest = links[i];
                }
            }
            return closest;
        }

        function syncTouchAction() {
            if (!mobileMenu) return;
            var needsScroll = mobileMenu.scrollHeight > mobileMenu.clientHeight + 2;
            navList.style.touchAction = needsScroll ? 'pan-y' : 'none';
        }

        navList.addEventListener('touchstart', function (event) {
            if (!event.touches || event.touches.length !== 1) return;
            syncTouchAction();
            isSwiping = true;
            activeSwipeLink = findLinkByY(event.touches[0].clientY);
            setMobilePageLinkHighlight(activeSwipeLink ? activeSwipeLink.getAttribute('data-nav-id') : page.id);
        }, { passive: true });

        navList.addEventListener('touchmove', function (event) {
            if (!isSwiping || !event.touches || event.touches.length !== 1) return;
            var needsScroll = mobileMenu && (mobileMenu.scrollHeight > mobileMenu.clientHeight + 2);
            if (!needsScroll) {
                event.preventDefault();
            }
            activeSwipeLink = findLinkByY(event.touches[0].clientY);
            setMobilePageLinkHighlight(activeSwipeLink ? activeSwipeLink.getAttribute('data-nav-id') : page.id);
        }, { passive: false });

        navList.addEventListener('touchend', function (event) {
            if (!isSwiping) return;
            isSwiping = false;
            var touch = event.changedTouches && event.changedTouches[0];
            var targetLink = touch ? findLinkByY(touch.clientY) : activeSwipeLink;
            activeSwipeLink = null;
            event.preventDefault();

            if (!targetLink) {
                setMobilePageLinkHighlight(page.id);
                return;
            }

            var targetId = targetLink.getAttribute('data-nav-id');
            var href = targetLink.getAttribute('href');
            if (targetId === page.id) {
                setMobilePageLinkHighlight(page.id);
                setMobileMenuState(false);
                return;
            }

            setMobilePageLinkHighlight(targetId);
            setMobileMenuState(false);
            if (href) {
                window.location.href = href;
            }
        }, { passive: false });

        navList.addEventListener('touchcancel', function () {
            isSwiping = false;
            activeSwipeLink = null;
            setMobilePageLinkHighlight(page.id);
        });

        window.addEventListener('pageshow', function () {
            setMobilePageLinkHighlight(page.id);
        });
    }

    function bindEvents() {
        var mobileMenuBtn = document.getElementById('mobile-menu-btn');
        var capsuleMenuBtn = document.getElementById('capsule-menu-btn');
        var capsuleHideBtn = document.getElementById('capsule-hide-btn');
        var capsuleInfoBtn = document.getElementById('capsule-info-btn');
        var capsuleLangBtn = document.getElementById('capsule-lang-btn');
        var capsuleLangMenu = document.getElementById('capsule-lang-menu');
        var mobileRestoreBarBtn = document.getElementById('mobile-restore-bar-btn');
        var pcDropdownBtn = document.getElementById('pc-dropdown-btn');
        var closeDropdownBtn = document.getElementById('close-dropdown-btn');
        var pcToggleBarBtn = document.getElementById('pc-toggle-bar-btn');
        var pcLangBtn = document.getElementById('pc-lang-btn');
        var pcLangMenu = document.getElementById('pc-lang-menu');

        if (mobileMenuBtn) {
            mobileMenuBtn.addEventListener('click', function (event) {
                event.stopPropagation();
                setMobileMenuState(true);
            });
        }

        if (capsuleMenuBtn) {
            capsuleMenuBtn.addEventListener('click', function (event) {
                event.stopPropagation();
                setMobileMenuState(false);
            });
        }

        if (capsuleHideBtn) {
            capsuleHideBtn.addEventListener('click', function (event) {
                event.stopPropagation();
                setMobileTopBarHidden(true);
            });
        }

        if (mobileRestoreBarBtn) {
            mobileRestoreBarBtn.addEventListener('click', function () {
                setMobileTopBarHidden(false);
            });
        }

        if (capsuleInfoBtn) {
            capsuleInfoBtn.addEventListener('click', function (event) {
                event.stopPropagation();
                setMobileMenuState(false);
                if (window.L4E_INFO_MODAL && window.L4E_INFO_MODAL.open) {
                    window.L4E_INFO_MODAL.open('terms');
                }
            });
        }

        if (capsuleLangBtn) {
            capsuleLangBtn.addEventListener('click', function (event) {
                event.stopPropagation();
                if (!capsuleLangMenu) return;
                var willOpen = capsuleLangMenu.classList.contains('hidden');
                capsuleLangMenu.classList.toggle('hidden', !willOpen);
                capsuleLangBtn.setAttribute('aria-expanded', String(willOpen));
            });
        }

        if (pcLangBtn) {
            pcLangBtn.addEventListener('click', function (event) {
                event.stopPropagation();
                if (!pcLangMenu) return;
                var willOpen = pcLangMenu.classList.contains('hidden');
                pcLangMenu.classList.toggle('hidden', !willOpen);
                pcLangBtn.setAttribute('aria-expanded', String(willOpen));
            });
        }

        if (pcDropdownBtn) {
            pcDropdownBtn.addEventListener('click', function () {
                var customDropdown = document.getElementById('custom-dropdown');
                var willOpen = customDropdown ? customDropdown.classList.contains('hidden') : false;
                setDropdownState(willOpen);
            });
        }

        if (closeDropdownBtn) {
            closeDropdownBtn.addEventListener('click', function () {
                setDropdownState(false);
            });
        }

        if (pcToggleBarBtn) {
            pcToggleBarBtn.addEventListener('click', function () {
                toggleDesktopTopBar();
            });
        }

        document.addEventListener('click', function (event) {
            var langOpt = event.target.closest('[data-set-lang]');
            if (langOpt) {
                event.stopPropagation();
                var code = langOpt.getAttribute('data-set-lang');
                if (window.L4E_I18N && window.L4E_I18N.setLang) {
                    window.L4E_I18N.setLang(code);
                }
                if (capsuleLangMenu) capsuleLangMenu.classList.add('hidden');
                if (capsuleLangBtn) capsuleLangBtn.setAttribute('aria-expanded', 'false');
                if (pcLangMenu) pcLangMenu.classList.add('hidden');
                if (pcLangBtn) pcLangBtn.setAttribute('aria-expanded', 'false');
                return;
            }

            if (event.target.closest('[data-close-dropdown]') || event.target.closest('.dropdown-link')) {
                setDropdownState(false);
            }

            if (event.target.closest('.mobile-link')) {
                setMobileMenuState(false);
            }

            var mobileMenu = document.getElementById('mobile-menu');
            var mobileMenuWrapper = document.getElementById('mobile-menu-wrapper');
            if (isMobileMenuOpen && mobileMenu && !mobileMenu.contains(event.target) && (!mobileMenuWrapper || !mobileMenuWrapper.contains(event.target))) {
                setMobileMenuState(false);
            }

            var pcLangWrapper = document.getElementById('pc-lang-wrapper');
            if (pcLangMenu && !pcLangMenu.classList.contains('hidden') && (!pcLangWrapper || !pcLangWrapper.contains(event.target))) {
                pcLangMenu.classList.add('hidden');
                if (pcLangBtn) pcLangBtn.setAttribute('aria-expanded', 'false');
            }
        });

        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape') {
                if (isDesktopDropdownOpen) setDropdownState(false);
                if (isMobileMenuOpen) setMobileMenuState(false);
                if (pcLangMenu) pcLangMenu.classList.add('hidden');
            }
        });

        document.querySelectorAll('footer a').forEach(function (link) {
            link.addEventListener('click', function () {
                link.blur();
            });
        });

        window.addEventListener('resize', syncSectionScrollMargin, { passive: true });
        window.addEventListener('l4e:langchange', function () {
            updateLangUI();
        });
    }

    window.L4E_LAYOUT = {
        syncBackgroundScrollLock: syncBackgroundScrollLock,
        syncHeaderWithFooter: syncHeaderWithFooter,
        pushFooterBelowMobileMenu: pushFooterBelowMobileMenu,
        closeDropdown: function () { setDropdownState(false); },
        closeMobileMenu: function () { setMobileMenuState(false); }
    };
    window.syncBackgroundScrollLock = syncBackgroundScrollLock;

    document.addEventListener('DOMContentLoaded', function () {
        renderHeader();
        renderFooter();
        if (window.L4E_I18N && window.L4E_I18N.apply) {
            window.L4E_I18N.apply(document);
        }
        updateLangUI();
        bindEvents();
        initMobileNavSwipe();
        initScrollSpy();
        syncHeaderSpacer();
        syncSectionScrollMargin();
    });
})();
