(function () {
    function t(key, params) {
        return window.L4E_I18N && window.L4E_I18N.t ? window.L4E_I18N.t(key, params) : key;
    }

    function normalizeToken(str) {
        if (!str) return '';
        return String(str)
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[^a-z0-9]+/g, ' ')
            .trim();
    }

    function syncOptgroupLabels() {
        var groups = document.querySelectorAll('optgroup[data-i18n-label]');
        for (var i = 0; i < groups.length; i++) {
            var key = groups[i].getAttribute('data-i18n-label');
            var translated = t(key);
            if (translated && translated !== key) {
                groups[i].setAttribute('label', translated);
            }
        }
    }

    function getHeaderOffset() {
        var header = document.getElementById('main-header');
        if (!header) return 96;
        var rect = header.getBoundingClientRect();
        return Math.max(0, Math.round(header.offsetHeight || rect.bottom || 96));
    }

    function smoothScrollToElement(el) {
        if (!el) return;
        var offset = getHeaderOffset();
        var top = Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY - offset - 16));
        window.scrollTo({ top: top, behavior: 'smooth' });
    }

    function resolveCourseOptionValue(selectEl, rawQuery) {
        if (!selectEl || !rawQuery) return null;
        var options = selectEl.options;
        for (var i = 0; i < options.length; i++) {
            if (options[i].value && options[i].value === rawQuery) {
                return options[i].value;
            }
        }
        var target = normalizeToken(rawQuery);
        if (!target) return null;

        for (var j = 0; j < options.length; j++) {
            var opt = options[j];
            if (!opt.value) continue;
            if (normalizeToken(opt.value) === target) return opt.value;
            if (normalizeToken(opt.textContent) === target) return opt.value;
            var aliases = (opt.getAttribute('data-aliases') || '').split(',');
            for (var a = 0; a < aliases.length; a++) {
                if (normalizeToken(aliases[a]) === target) return opt.value;
            }
        }

        for (var k = 0; k < options.length; k++) {
            var optPartial = options[k];
            if (!optPartial.value) continue;
            var aliasList = (optPartial.getAttribute('data-aliases') || '').split(',');
            for (var b = 0; b < aliasList.length; b++) {
                var normAlias = normalizeToken(aliasList[b]);
                if (normAlias && (target.indexOf(normAlias) !== -1 || normAlias.indexOf(target) !== -1)) {
                    return optPartial.value;
                }
            }
        }
        return null;
    }

    function openAccordionSection(key) {
        var btn = document.getElementById('l4e-acc-btn-0-' + key);
        if (!btn) {
            var infoSec = document.getElementById('info');
            if (infoSec) smoothScrollToElement(infoSec);
            return;
        }
        var article = btn.closest('.accordion-item');
        var isOpen = article && article.getAttribute('data-open') === 'true';
        if (!isOpen) {
            btn.click();
        }
        window.setTimeout(function () {
            var target = key === 'methodology'
                ? (document.getElementById('l4e-cefr-block') || article)
                : article;
            smoothScrollToElement(target);
        }, isOpen ? 20 : 360);
    }

    function initLeadForm() {
        var form = document.getElementById('lead-form');
        var successBox = document.getElementById('success-box');
        var sendAnotherBtn = document.getElementById('lead-send-another-btn');
        var courseSelect = document.getElementById('course');
        var promoCheckbox = document.getElementById('promo-discount');
        var peopleContainer = document.getElementById('people-count-container');
        var totalPeopleSelect = document.getElementById('total-people');
        var submitTutoringBtn = document.getElementById('submit-tutoring-btn');
        var contactSection = document.getElementById('contact');

        syncOptgroupLabels();

        function reopenFormIfHidden() {
            if (form && form.classList.contains('hidden')) {
                form.classList.remove('hidden');
            }
            if (successBox && !successBox.classList.contains('hidden')) {
                successBox.classList.add('hidden');
            }
        }

        function syncPeopleVisibility() {
            if (!promoCheckbox || !peopleContainer) return;
            peopleContainer.classList.toggle('hidden', !promoCheckbox.checked);
        }

        function selectCourse(courseKey, shouldScroll) {
            if (!courseSelect) return false;
            var resolved = resolveCourseOptionValue(courseSelect, courseKey);
            if (!resolved) return false;
            reopenFormIfHidden();
            courseSelect.value = resolved;
            if (shouldScroll && contactSection) {
                smoothScrollToElement(contactSection);
                window.setTimeout(function () {
                    var nameInput = document.getElementById('name');
                    if (nameInput && !nameInput.value) {
                        nameInput.focus({ preventScroll: true });
                    }
                }, 420);
            }
            return true;
        }

        if (promoCheckbox) {
            promoCheckbox.addEventListener('change', syncPeopleVisibility);
            syncPeopleVisibility();
        }

        var courseTriggers = document.querySelectorAll('[data-course]');
        for (var i = 0; i < courseTriggers.length; i++) {
            courseTriggers[i].addEventListener('click', function (event) {
                event.preventDefault();
                selectCourse(this.getAttribute('data-course'), true);
            });
        }

        var promoTriggers = document.querySelectorAll('[data-apply-promo]');
        for (var j = 0; j < promoTriggers.length; j++) {
            promoTriggers[j].addEventListener('click', function (event) {
                event.preventDefault();
                reopenFormIfHidden();
                if (promoCheckbox) {
                    promoCheckbox.checked = true;
                    syncPeopleVisibility();
                }
                if (contactSection) {
                    smoothScrollToElement(contactSection);
                }
            });
        }

        if (submitTutoringBtn) {
            submitTutoringBtn.addEventListener('click', function () {
                var selectedRadio = document.querySelector('input[name="tutoring_package"]:checked');
                if (selectedRadio && selectedRadio.value) {
                    selectCourse(selectedRadio.value, true);
                }
            });
        }

        if (sendAnotherBtn && form && successBox) {
            sendAnotherBtn.addEventListener('click', function () {
                form.reset();
                syncPeopleVisibility();
                reopenFormIfHidden();
                var nameInput = document.getElementById('name');
                if (nameInput) nameInput.focus();
            });
        }

        document.addEventListener('click', function (event) {
            var accTrigger = event.target.closest('[data-open-accordion]');
            if (accTrigger) {
                event.preventDefault();
                openAccordionSection(accTrigger.getAttribute('data-open-accordion'));
            }
        });

        if (form) {
            form.addEventListener('submit', function (event) {
                event.preventDefault();
                if (!form.reportValidity()) return;

                var nameVal = (document.getElementById('name').value || '').trim();
                var emailVal = (document.getElementById('email').value || '').trim();
                var countryCodeEl = document.getElementById('country-code');
                var countryCode = countryCodeEl ? countryCodeEl.value : '';
                var phoneRaw = (document.getElementById('phone').value || '').trim();
                var fullPhone = (countryCode && countryCode !== 'other' && countryCode !== 'otro')
                    ? (countryCode + ' ' + phoneRaw)
                    : phoneRaw;
                var selectedOption = courseSelect && courseSelect.selectedIndex >= 0
                    ? courseSelect.options[courseSelect.selectedIndex]
                    : null;
                var courseDisplay = selectedOption ? selectedOption.textContent.trim() : (courseSelect ? courseSelect.value : '');
                var messageVal = (document.getElementById('message').value || '').trim();
                var promoChecked = Boolean(promoCheckbox && promoCheckbox.checked);
                var totalPeople = totalPeopleSelect ? totalPeopleSelect.value : '2';

                var lines = [
                    t('contact.whatsappMsg.greeting'),
                    '',
                    '*' + t('contact.whatsappMsg.name') + ':* ' + nameVal,
                    '*' + t('contact.whatsappMsg.phone') + ':* ' + fullPhone
                ];
                if (emailVal) {
                    lines.push('*' + t('contact.whatsappMsg.email') + ':* ' + emailVal);
                }
                lines.push('*' + t('contact.whatsappMsg.course') + ':* ' + courseDisplay);
                if (promoChecked) {
                    lines.push('*' + t('contact.whatsappMsg.promo') + ':* ' + t('contact.whatsappMsg.promoYes', { people: totalPeople }));
                }
                if (messageVal) {
                    lines.push('*' + t('contact.whatsappMsg.goal') + ':* ' + messageVal);
                }

                var waNumber = (window.L4E_CONFIG && window.L4E_CONFIG.WHATSAPP_NUMBER) || '50372176328';
                var waUrl = 'https://wa.me/' + waNumber + '?text=' + encodeURIComponent(lines.join('\n'));
                window.open(waUrl, '_blank', 'noopener,noreferrer');

                form.classList.add('hidden');
                if (successBox) {
                    successBox.classList.remove('hidden');
                    smoothScrollToElement(successBox);
                }
            });
        }

        var params = new URLSearchParams(window.location.search);
        var urlCourse = params.get('course');
        if (urlCourse) {
            var matched = selectCourse(urlCourse, false);
            if (matched && contactSection) {
                window.setTimeout(function () {
                    smoothScrollToElement(contactSection);
                }, 220);
            }
        }
        if (params.get('promo') === '1' && promoCheckbox) {
            promoCheckbox.checked = true;
            syncPeopleVisibility();
        }
    }

    window.addEventListener('l4e:langchange', syncOptgroupLabels);

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initLeadForm);
    } else {
        initLeadForm();
    }
})();
