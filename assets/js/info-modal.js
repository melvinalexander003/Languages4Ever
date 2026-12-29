(function () {
    var activeTab = 'terms';
    var faqQuery = '';
    var legalTabKeys = ['terms', 'privacy'];
    var pendingAccordionScrollCleanup = null;

    function getInfoData() {
        return window.L4E_I18N && window.L4E_I18N.getData ? window.L4E_I18N.getData('infoModal') : null;
    }

    function createEl(tag, className, text) {
        var el = document.createElement(tag);
        if (className) el.className = className;
        if (text !== undefined && text !== null) el.textContent = text;
        return el;
    }

    function buildMethodologyNode(data) {
        var wrap = createEl('div', 'space-y-4 text-sm text-slate-600 leading-relaxed');
        wrap.appendChild(createEl('p', '', data.methodology.intro));

        var ul = createEl('ul', 'space-y-2.5');
        data.methodology.pillars.forEach(function (pillar) {
            var li = createEl('li', 'flex items-start gap-2.5');
            li.appendChild(createEl('i', 'fa-solid ' + pillar.icon + ' ' + pillar.color + ' mt-1 flex-shrink-0'));
            var span = createEl('span');
            span.appendChild(createEl('strong', 'text-slate-900', pillar.title + ': '));
            span.appendChild(document.createTextNode(pillar.text));
            li.appendChild(span);
            ul.appendChild(li);
        });
        wrap.appendChild(ul);

        var cefrBox = createEl('div', 'pt-4 space-y-3');
        cefrBox.id = 'l4e-cefr-block';
        cefrBox.appendChild(createEl('h3', 'font-display font-bold text-slate-900 text-sm sm:text-base', data.methodology.cefrTitle));
        cefrBox.appendChild(createEl('p', '', data.methodology.cefrIntro));

        var levelsWrap = createEl('div', 'space-y-3 text-sm text-slate-600 leading-relaxed');
        data.methodology.cefrLevels.forEach(function (lvl) {
            var item = createEl('p', '');
            item.appendChild(createEl('strong', 'font-bold text-slate-900', lvl.title + ' '));
            item.appendChild(document.createTextNode(lvl.text));
            levelsWrap.appendChild(item);
        });
        cefrBox.appendChild(levelsWrap);
        wrap.appendChild(cefrBox);
        return wrap;
    }

    function buildRequirementsNode(data) {
        var wrap = createEl('div', 'space-y-4 text-sm text-slate-600 leading-relaxed');
        wrap.appendChild(createEl('p', '', data.requirements.intro));

        var testHref = (window.L4E_CONFIG && window.L4E_CONFIG.ROUTES && window.L4E_CONFIG.ROUTES.test) || 'test.html';
        var ul = createEl('ul', 'space-y-2.5');
        data.requirements.items.forEach(function (item) {
            var li = createEl('li', 'flex items-start gap-2.5');
            li.appendChild(createEl('i', 'fa-solid ' + item.icon + ' ' + item.color + ' mt-1 flex-shrink-0'));
            var span = createEl('span');
            span.appendChild(createEl('strong', 'text-slate-900', item.title + ': '));
            if (item.hasTestLink) {
                var parts = item.text.split('{testLink}');
                span.appendChild(document.createTextNode(parts[0] || ''));
                var link = createEl('a', 'text-brand-600 font-semibold underline hover:text-brand-700', data.requirements.testLinkText);
                link.setAttribute('href', testHref);
                span.appendChild(link);
                span.appendChild(document.createTextNode(parts[1] || ''));
            } else {
                span.appendChild(document.createTextNode(item.text));
            }
            li.appendChild(span);
            ul.appendChild(li);
        });
        wrap.appendChild(ul);
        return wrap;
    }

    function buildFaqNode(data, withSearch) {
        var wrap = createEl('div', 'space-y-4 text-sm text-slate-600 leading-relaxed');
        var list = createEl('div', withSearch ? 'space-y-3' : 'space-y-4');

        function renderList(term) {
            list.textContent = '';
            var norm = (term || '').trim().toLowerCase();
            var filtered = data.faq.filter(function (entry) {
                if (!norm) return true;
                return entry.q.toLowerCase().indexOf(norm) !== -1 || entry.a.toLowerCase().indexOf(norm) !== -1;
            });
            if (filtered.length === 0) {
                list.appendChild(createEl('p', 'text-slate-500 italic py-2', data.faqNoResults));
                return;
            }
            filtered.forEach(function (entry) {
                var block = createEl('div', withSearch ? 'p-3.5 rounded-xl bg-slate-50 border border-slate-200/80' : 'space-y-1');
                block.appendChild(createEl('h4', 'font-bold text-slate-900', entry.q));
                block.appendChild(createEl('p', withSearch ? 'mt-1 text-slate-600' : 'text-slate-600', entry.a));
                list.appendChild(block);
            });
        }

        if (withSearch) {
            var searchWrap = createEl('div', 'relative');
            var icon = createEl('i', 'fa-solid fa-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs');
            var input = createEl('input', 'w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-500');
            input.type = 'search';
            input.value = faqQuery;
            input.placeholder = data.faqSearchPlaceholder;
            input.addEventListener('input', function () {
                faqQuery = input.value;
                renderList(faqQuery);
            });
            searchWrap.appendChild(icon);
            searchWrap.appendChild(input);
            wrap.appendChild(searchWrap);
        }

        renderList(withSearch ? faqQuery : '');
        wrap.appendChild(list);
        return wrap;
    }

    function buildClausesNode(section, headingText, asModal) {
        if (asModal) {
            var modalWrap = createEl('div', 'space-y-3');
            modalWrap.appendChild(createEl('h4', 'font-bold text-slate-900 text-base', headingText));
            modalWrap.appendChild(createEl('p', 'text-slate-700 text-sm leading-relaxed', section.intro));
            var ul = createEl('ul', 'list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-600');
            section.clauses.forEach(function (clause) {
                var li = createEl('li');
                li.appendChild(createEl('strong', 'text-slate-800', clause.title + ': '));
                li.appendChild(document.createTextNode(clause.text));
                ul.appendChild(li);
            });
            modalWrap.appendChild(ul);
            return modalWrap;
        }
        var wrap = createEl('div', 'space-y-4 text-sm text-slate-600 leading-relaxed');
        wrap.appendChild(createEl('p', '', section.intro));
        section.clauses.forEach(function (clause) {
            var block = createEl('div', 'space-y-1');
            block.appendChild(createEl('h4', 'font-bold text-slate-900', clause.title));
            block.appendChild(createEl('p', '', clause.text));
            wrap.appendChild(block);
        });
        return wrap;
    }

    function buildAccordionContent(tabKey, data) {
        if (tabKey === 'methodology') return buildMethodologyNode(data);
        if (tabKey === 'requirements') return buildRequirementsNode(data);
        if (tabKey === 'faq') return buildFaqNode(data, false);
        if (tabKey === 'terms') return buildClausesNode(data.terms, data.tabs.terms, false);
        return buildClausesNode(data.privacy, data.tabs.privacy, false);
    }

    function ensureModal() {
        var existing = document.getElementById('info-modal');
        if (existing) return existing;

        var dialog = createEl('dialog', 'p-0 m-auto bg-transparent border-0 max-w-2xl w-[calc(100%-2rem)] rounded-3xl shadow-2xl backdrop:bg-slate-900/80 backdrop:backdrop-blur-sm');
        dialog.id = 'info-modal';
        dialog.innerHTML = ''
            + '<div class="bg-white rounded-3xl w-full max-h-[85dvh] flex flex-col overflow-hidden border border-slate-200">'
            + '  <div class="bg-slate-900 text-white p-4 sm:p-5 flex items-center justify-between border-b border-slate-800 flex-shrink-0">'
            + '    <div class="flex items-center gap-2">'
            + '      <i class="fa-solid fa-circle-info text-brand-400 text-lg"></i>'
            + '      <h3 id="modal-title" class="font-display font-bold text-base sm:text-xl leading-tight"></h3>'
            + '    </div>'
            + '    <button type="button" id="info-modal-close-top" class="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors flex-shrink-0" aria-label="Close">'
            + '      <i class="fa-solid fa-xmark"></i>'
            + '    </button>'
            + '  </div>'
            + '  <div id="info-modal-tabs" class="grid grid-cols-2 border-b border-slate-200 bg-slate-50 px-2 sm:px-4 pt-2.5 gap-1.5 sm:gap-2 flex-shrink-0"></div>'
            + '  <div id="info-modal-body" class="p-5 sm:p-6 overflow-y-auto overscroll-contain space-y-4 text-slate-700 text-sm leading-relaxed flex-1 min-h-0"></div>'
            + '  <div class="p-4 bg-slate-50 border-t border-slate-200 shadow-[0_-4px_12px_-2px_rgba(15,23,42,0.08)] relative z-10 text-right flex-shrink-0">'
            + '    <button type="button" id="info-modal-close-bottom" class="px-5 py-2 rounded-xl bg-slate-800 text-white font-semibold text-xs hover:bg-slate-900 transition-colors"></button>'
            + '  </div>'
            + '</div>';

        document.body.appendChild(dialog);

        dialog.addEventListener('click', function (event) {
            if (event.target === dialog) {
                closeModal();
            }
        });

        dialog.addEventListener('close', function () {
            if (window.L4E_LAYOUT && window.L4E_LAYOUT.syncBackgroundScrollLock) {
                window.L4E_LAYOUT.syncBackgroundScrollLock();
            }
        });

        dialog.querySelector('#info-modal-close-top').addEventListener('click', closeModal);
        dialog.querySelector('#info-modal-close-bottom').addEventListener('click', closeModal);

        return dialog;
    }

    function renderModal() {
        var data = getInfoData();
        if (!data) return;
        var dialog = ensureModal();
        dialog.querySelector('#modal-title').textContent = data.legalTitle || data.title;
        dialog.querySelector('#info-modal-close-bottom').textContent = data.close;
        dialog.querySelector('#info-modal-close-top').setAttribute('aria-label', data.close);

        var tabsWrap = dialog.querySelector('#info-modal-tabs');
        tabsWrap.textContent = '';
        legalTabKeys.forEach(function (key) {
            var isActive = key === activeTab;
            var btnClasses = 'px-2 sm:px-3 py-2 sm:py-2.5 rounded-t-xl font-semibold text-xs sm:text-sm leading-snug text-center transition-all border-b-2 '
                + (isActive
                    ? 'border-brand-600 text-brand-600 bg-white'
                    : 'border-transparent text-slate-600 hover:text-slate-900');
            var btn = createEl('button', btnClasses, data.tabs[key]);
            btn.type = 'button';
            btn.id = 'tab-btn-' + key;
            btn.setAttribute('aria-selected', String(isActive));
            btn.addEventListener('click', function () {
                activeTab = key;
                renderModal();
            });
            tabsWrap.appendChild(btn);
        });

        var body = dialog.querySelector('#info-modal-body');
        body.textContent = '';
        var section = activeTab === 'privacy' ? data.privacy : data.terms;
        body.appendChild(buildClausesNode(section, data.tabs[activeTab], true));
    }

    function openModal(tab) {
        activeTab = tab === 'privacy' ? 'privacy' : 'terms';
        renderModal();
        var dialog = ensureModal();
        if (!dialog.open) {
            dialog.showModal();
        }
        if (window.L4E_LAYOUT && window.L4E_LAYOUT.syncBackgroundScrollLock) {
            window.L4E_LAYOUT.syncBackgroundScrollLock();
        }
    }

    function closeModal() {
        var dialog = document.getElementById('info-modal');
        if (dialog && dialog.open) {
            dialog.close();
        }
    }

    function getVisibleHeaderOffset() {
        var mainHeader = document.getElementById('main-header');
        if (!mainHeader) return 0;
        var rect = mainHeader.getBoundingClientRect();
        var measured = mainHeader.offsetHeight || Math.max(0, rect.bottom);
        return Math.max(0, Math.round(measured));
    }

    function scrollAccordionArticleIntoView(article, watchPanel) {
        if (pendingAccordionScrollCleanup) {
            pendingAccordionScrollCleanup();
            pendingAccordionScrollCleanup = null;
        }
        var completed = false;
        function performScroll() {
            if (completed) return;
            completed = true;
            if (pendingAccordionScrollCleanup) {
                pendingAccordionScrollCleanup();
                pendingAccordionScrollCleanup = null;
            }
            if (article.getAttribute('data-open') !== 'true') return;
            var headerOffset = getVisibleHeaderOffset();
            var targetY = Math.max(0, Math.round(article.getBoundingClientRect().top + window.scrollY - headerOffset));
            window.scrollTo({ top: targetY, behavior: 'smooth' });
        }
        function onTransitionEnd(event) {
            if (event.target === watchPanel && event.propertyName === 'grid-template-rows') {
                performScroll();
            }
        }
        var fallbackTimer = setTimeout(performScroll, 310);
        if (watchPanel) {
            watchPanel.addEventListener('transitionend', onTransitionEnd);
        }
        pendingAccordionScrollCleanup = function () {
            clearTimeout(fallbackTimer);
            if (watchPanel) {
                watchPanel.removeEventListener('transitionend', onTransitionEnd);
            }
        };
    }

    function renderInlineAccordions() {
        var containers = document.querySelectorAll('[data-l4e-accordion]');
        if (containers.length === 0) return;
        var data = getInfoData();
        if (!data) return;

        var meta = [
            { key: 'methodology', icon: 'fa-graduation-cap', iconColor: 'text-brand-600' },
            { key: 'requirements', icon: 'fa-list-check', iconColor: 'text-emerald-600' },
            { key: 'faq', icon: 'fa-circle-question', iconColor: 'text-amber-600' },
            { key: 'terms', icon: 'fa-file-contract', iconColor: 'text-purple-600' },
            { key: 'privacy', icon: 'fa-shield-halved', iconColor: 'text-slate-700' }
        ];

        containers.forEach(function (container, containerIdx) {
            var closeOthers = container.getAttribute('data-close-others') !== 'false';
            container.textContent = '';

            var header = createEl('div', 'w-full px-4 sm:px-6 lg:px-8 py-7 sm:py-9 bg-white border-b border-slate-200 text-center');
            header.appendChild(createEl('span', 'inline-block text-xs font-bold uppercase tracking-widest text-brand-600', data.badge));
            header.appendChild(createEl('h2', 'text-2xl sm:text-3xl font-display font-extrabold text-slate-900 mt-3', data.title));
            header.appendChild(createEl('p', 'text-sm sm:text-base text-slate-600 mt-2 max-w-2xl mx-auto', data.subtitle));
            container.appendChild(header);

            var list = createEl('div', 'w-full bg-white divide-y divide-slate-200');
            if (containerIdx === 0) list.id = 'accordion-container';
            meta.forEach(function (item) {
                var panelId = 'l4e-acc-panel-' + containerIdx + '-' + item.key;
                var btnId = 'l4e-acc-btn-' + containerIdx + '-' + item.key;

                var article = createEl('article', 'accordion-item w-full bg-white');
                article.setAttribute('data-open', 'false');

                var trigger = createEl('button', 'accordion-trigger w-full flex items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 py-3.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-500 transition-colors');
                trigger.type = 'button';
                trigger.id = btnId;
                trigger.setAttribute('aria-expanded', 'false');
                trigger.setAttribute('aria-controls', panelId);

                var left = createEl('span', 'flex items-center gap-3');
                left.appendChild(createEl('i', 'fa-solid ' + item.icon + ' ' + item.iconColor + ' w-5 text-center flex-shrink-0 text-sm'));
                left.appendChild(createEl('span', 'font-display font-bold text-sm sm:text-base text-slate-900', data.tabs[item.key]));
                trigger.appendChild(left);
                trigger.appendChild(createEl('i', 'fa-solid fa-chevron-down accordion-chevron text-slate-400 text-xs flex-shrink-0'));

                var panel = createEl('div', 'accordion-panel');
                panel.id = panelId;
                panel.setAttribute('role', 'region');
                panel.setAttribute('aria-labelledby', btnId);

                var inner = createEl('div', 'accordion-panel-inner');
                var body = createEl('div', 'px-4 sm:px-6 lg:px-8 pb-6 pt-2 bg-white');
                body.appendChild(buildAccordionContent(item.key, data));
                inner.appendChild(body);
                panel.appendChild(inner);

                trigger.addEventListener('click', function () {
                    var isOpen = article.getAttribute('data-open') === 'true';
                    var closingPanel = null;
                    if (closeOthers) {
                        var siblings = list.querySelectorAll('.accordion-item');
                        for (var s = 0; s < siblings.length; s++) {
                            if (siblings[s] !== article && siblings[s].getAttribute('data-open') === 'true') {
                                closingPanel = siblings[s].querySelector('.accordion-panel');
                            }
                            siblings[s].setAttribute('data-open', 'false');
                            siblings[s].querySelector('.accordion-trigger').setAttribute('aria-expanded', 'false');
                        }
                    }
                    var nextState = !isOpen;
                    article.setAttribute('data-open', String(nextState));
                    trigger.setAttribute('aria-expanded', String(nextState));
                    if (nextState) {
                        scrollAccordionArticleIntoView(article, closingPanel || panel);
                    }
                });

                article.appendChild(trigger);
                article.appendChild(panel);
                list.appendChild(article);
            });

            container.appendChild(list);
        });
    }

    document.addEventListener('click', function (event) {
        var trigger = event.target.closest('[data-modal-tab], [data-modal]');
        if (!trigger) return;
        event.preventDefault();
        event.stopPropagation();
        openModal(trigger.getAttribute('data-modal-tab') || trigger.getAttribute('data-modal'));
    });

    window.addEventListener('l4e:langchange', function () {
        var dialog = document.getElementById('info-modal');
        if (dialog && dialog.open) {
            renderModal();
        }
        renderInlineAccordions();
    });

    window.L4E_INFO_MODAL = {
        open: openModal,
        close: closeModal,
        renderAccordions: renderInlineAccordions
    };

    document.addEventListener('DOMContentLoaded', function () {
        ensureModal();
        renderInlineAccordions();
    });
})();
