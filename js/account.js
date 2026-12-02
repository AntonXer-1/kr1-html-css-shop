const shopAccount = (() => {
    const sessionKey = 'shopproject-active-profile';
    const profilePrefix = 'shopproject-profile:';
    const guestKeys = ['shopproject-favorites', 'shopproject-cart'];

    function readProfile(login) {
        return JSON.parse(localStorage.getItem(profilePrefix + login) ?? 'null');
    }

    function saveProfile(login, profile) {
        localStorage.setItem(profilePrefix + login, JSON.stringify(profile));
    }

    function activeLogin() {
        try {
            const login = sessionStorage.getItem(sessionKey);
            return login && readProfile(login) ? login : null;
        } catch {
            return null;
        }
    }

    function getList(login, key) {
        return readProfile(login)?.lists[key];
    }

    function setList(login, key, value) {
        const profile = readProfile(login);
        if (!profile) throw new Error('Профиль недоступен');
        profile.lists[key] = value;
        saveProfile(login, profile);
    }

    async function passwordHash(password, salt) {
        const encoder = new TextEncoder();
        const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits']);
        const hash = await crypto.subtle.deriveBits({
            name: 'PBKDF2',
            salt: encoder.encode(salt),
            iterations: 600000,
            hash: 'SHA-256',
        }, key, 256);
        return Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, '0')).join('');
    }

    function readGuestLists() {
        const lists = {};
        for (const key of guestKeys) {
            const saved = localStorage.getItem(key);
            if (saved === null) continue;
            try {
                lists[key] = JSON.parse(saved);
            } catch {
                // Повреждённую запись не переносим в новый профиль.
            }
        }
        return lists;
    }

    async function register(login, password) {
        if (readProfile(login)) return false;
        const salt = crypto.randomUUID();
        const hash = await passwordHash(password, salt);
        if (readProfile(login)) return false;

        const lists = readGuestLists();
        sessionStorage.setItem(sessionKey, login);
        try {
            saveProfile(login, { salt, hash, lists });
        } catch (error) {
            sessionStorage.removeItem(sessionKey);
            throw error;
        }
        for (const key of Object.keys(lists)) localStorage.removeItem(key);
        return true;
    }

    const forms = document.querySelector('[data-account-forms]');
    if (forms) {
        const panel = document.querySelector('[data-account-profile]');
        const username = panel.querySelector('[data-account-name]');
        const feedback = document.querySelector('[data-account-message]');
        const loginInput = document.getElementById('login-name');

        function renderAccount() {
            const login = activeLogin();
            forms.hidden = Boolean(login);
            panel.hidden = !login;
            username.textContent = login ?? '';
        }

        function announceChange(message) {
            renderAccount();
            feedback.textContent = message;
            (activeLogin() ? username : loginInput).focus();
            window.dispatchEvent(new Event('shop-account-change'));
        }

        const buttons = forms.querySelectorAll('button[type="submit"]');
        forms.addEventListener('submit', async event => {
            event.preventDefault();
            const form = event.target;
            const login = form.elements.username.value.trim().normalize('NFC').toLowerCase();
            const password = form.elements.password.value;
            const creating = form.dataset.accountForm === 'register';

            if (creating && (!/^[\p{L}\p{N}_.-]{3,32}$/u.test(login) || password.length < 8)) {
                feedback.textContent = 'Проверьте длину и формат логина и пароля.';
                return;
            }

            buttons.forEach(button => { button.disabled = true; });
            feedback.textContent = '';
            try {
                if (creating) {
                    if (!await register(login, password)) {
                        feedback.textContent = 'Этот логин уже занят в данном браузере.';
                        return;
                    }
                } else {
                    const profile = readProfile(login);
                    if (!profile || await passwordHash(password, profile.salt) !== profile.hash) {
                        feedback.textContent = 'Проверьте логин и пароль.';
                        return;
                    }
                    sessionStorage.setItem(sessionKey, login);
                }
                forms.querySelectorAll('form').forEach(item => item.reset());
                announceChange(creating ? 'Аккаунт создан.' : 'Вы вошли в аккаунт.');
            } catch {
                feedback.textContent = 'Вход недоступен. Проверьте, разрешено ли хранилище браузера, и откройте сайт по HTTPS.';
            } finally {
                buttons.forEach(button => { button.disabled = false; });
            }
        });

        panel.querySelector('[data-account-logout]').addEventListener('click', () => {
            sessionStorage.removeItem(sessionKey);
            announceChange('Вы вышли из аккаунта.');
        });

        renderAccount();
        window.addEventListener('pageshow', event => {
            if (event.persisted) renderAccount();
        });
    }

    return { activeLogin, getList, setList };
})();
