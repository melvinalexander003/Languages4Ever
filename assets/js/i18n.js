(function () {
    var cfg = window.L4E_CONFIG || {};
    var supported = cfg.SUPPORTED_LANGS || ['es', 'en', 'fr'];
    var fallback = cfg.FALLBACK_LANG || 'en';
    var storageKey = (cfg.STORAGE_KEYS && cfg.STORAGE_KEYS.lang) || 'l4e_lang';

    window.L4E_I18N = window.L4E_I18N || { common: {}, pages: {} };

    function normalizeLang(code) {
        if (!code || typeof code !== 'string') return null;
        var shortCode = code.trim().toLowerCase().slice(0, 2);
        return supported.indexOf(shortCode) !== -1 ? shortCode : null;
    }

    function detectInitialLang() {
        try {
            var saved = normalizeLang(window.localStorage.getItem(storageKey));
            if (saved) return saved;
        } catch (e) {}

        var candidates = [];
        if (Array.isArray(navigator.languages)) {
            candidates = candidates.concat(navigator.languages);
        }
        if (navigator.language) {
            candidates.push(navigator.language);
        }
        for (var i = 0; i < candidates.length; i++) {
            var match = normalizeLang(candidates[i]);
            if (match) return match;
        }
        return fallback;
    }

    var currentLang = detectInitialLang();

    function getByPath(obj, path) {
        if (!obj || !path) return undefined;
        var parts = path.split('.');
        var cur = obj;
        for (var i = 0; i < parts.length; i++) {
            if (cur === null || cur === undefined || typeof cur !== 'object') return undefined;
            cur = cur[parts[i]];
        }
        return cur;
    }

    function interpolate(str, params) {
        if (typeof str !== 'string' || !params) return str;
        return str.replace(/\{(\w+)\}/g, function (match, token) {
            return Object.prototype.hasOwnProperty.call(params, token) ? String(params[token]) : match;
        });
    }

    function resolveValue(key, lang) {
        var pageId = window.L4E_PAGE && window.L4E_PAGE.id;
        var pages = window.L4E_I18N.pages || {};
        var common = window.L4E_I18N.common || {};
        var val;

        if (pageId && pages[pageId] && pages[pageId][lang]) {
            val = getByPath(pages[pageId][lang], key);
            if (val !== undefined) return val;
        }
        if (common[lang]) {
            val = getByPath(common[lang], key);
            if (val !== undefined) return val;
        }
        if (lang !== fallback) {
            if (pageId && pages[pageId] && pages[pageId][fallback]) {
                val = getByPath(pages[pageId][fallback], key);
                if (val !== undefined) return val;
            }
            if (common[fallback]) {
                val = getByPath(common[fallback], key);
                if (val !== undefined) return val;
            }
        }
        return undefined;
    }

    function t(key, params) {
        var val = resolveValue(key, currentLang);
        if (typeof val === 'string') {
            return interpolate(val, params);
        }
        return key;
    }

    function getData(key) {
        return resolveValue(key, currentLang);
    }

    function apply(root) {
        var scope = root || document;
        if (scope === document) {
            document.documentElement.lang = currentLang;
            var pageId = window.L4E_PAGE && window.L4E_PAGE.id;
            var titleKey = (window.L4E_PAGE && window.L4E_PAGE.titleKey) || (pageId ? 'titles.' + pageId : null);
            if (titleKey) {
                var resolvedTitle = resolveValue(titleKey, currentLang);
                if (typeof resolvedTitle === 'string') {
                    document.title = resolvedTitle;
                }
            }
            var descKey = (window.L4E_PAGE && window.L4E_PAGE.descriptionKey) || 'meta.description';
            var resolvedDesc = resolveValue(descKey, currentLang);
            if (typeof resolvedDesc === 'string') {
                var metaDesc = document.querySelector('meta[name="description"]');
                if (metaDesc) metaDesc.setAttribute('content', resolvedDesc);
            }
        }

        var textNodes = scope.querySelectorAll('[data-i18n]');
        for (var i = 0; i < textNodes.length; i++) {
            var el = textNodes[i];
            var key = el.getAttribute('data-i18n');
            var yearParams = key === 'footer.rights' ? { year: new Date().getFullYear() } : undefined;
            var translated = resolveValue(key, currentLang);
            if (typeof translated === 'string') {
                el.textContent = interpolate(translated, yearParams);
            }
        }

        var htmlNodes = scope.querySelectorAll('[data-i18n-html]');
        for (var j = 0; j < htmlNodes.length; j++) {
            var htmlEl = htmlNodes[j];
            var htmlKey = htmlEl.getAttribute('data-i18n-html');
            var htmlVal = resolveValue(htmlKey, currentLang);
            if (typeof htmlVal === 'string') {
                htmlEl.innerHTML = htmlVal;
            }
        }

        var placeholderNodes = scope.querySelectorAll('[data-i18n-placeholder]');
        for (var k = 0; k < placeholderNodes.length; k++) {
            var phEl = placeholderNodes[k];
            var phVal = resolveValue(phEl.getAttribute('data-i18n-placeholder'), currentLang);
            if (typeof phVal === 'string') phEl.setAttribute('placeholder', phVal);
        }

        var ariaNodes = scope.querySelectorAll('[data-i18n-aria]');
        for (var m = 0; m < ariaNodes.length; m++) {
            var ariaEl = ariaNodes[m];
            var ariaVal = resolveValue(ariaEl.getAttribute('data-i18n-aria'), currentLang);
            if (typeof ariaVal === 'string') ariaEl.setAttribute('aria-label', ariaVal);
        }

        var titleNodes = scope.querySelectorAll('[data-i18n-title]');
        for (var n = 0; n < titleNodes.length; n++) {
            var titleEl = titleNodes[n];
            var titleVal = resolveValue(titleEl.getAttribute('data-i18n-title'), currentLang);
            if (typeof titleVal === 'string') titleEl.setAttribute('title', titleVal);
        }
    }

    function setLang(nextLang, options) {
        var valid = normalizeLang(nextLang);
        if (!valid) return currentLang;
        currentLang = valid;
        if (!options || options.persist !== false) {
            try {
                window.localStorage.setItem(storageKey, currentLang);
            } catch (e) {}
        }
        apply(document);
        window.dispatchEvent(new CustomEvent('l4e:langchange', { detail: { lang: currentLang } }));
        return currentLang;
    }

    function getLang() {
        return currentLang;
    }

    window.addEventListener('storage', function (event) {
        if (event.key === storageKey && event.newValue) {
            var synced = normalizeLang(event.newValue);
            if (synced && synced !== currentLang) {
                setLang(synced, { persist: false });
            }
        }
    });

    window.L4E_I18N.t = t;
    window.L4E_I18N.getData = getData;
    window.L4E_I18N.apply = apply;
    window.L4E_I18N.setLang = setLang;
    window.L4E_I18N.getLang = getLang;

    document.addEventListener('DOMContentLoaded', function () {
        apply(document);
    });
})();
