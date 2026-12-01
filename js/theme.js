(() => {
    const key = 'shopproject-theme';
    const root = document.documentElement;
    let savedTheme;
    try {
        savedTheme = localStorage.getItem(key);
    } catch {
        // Переключатель работает и при недоступном хранилище.
    }
    root.dataset.theme = savedTheme === 'dark' ? 'dark' : 'light';

    document.addEventListener('DOMContentLoaded', () => {
        const button = document.querySelector('.theme-toggle');
        if (!button) return;
        function updateLabel() {
            button.textContent = root.dataset.theme === 'dark' ? 'Светлая тема' : 'Тёмная тема';
        }
        updateLabel();
        button.hidden = false;
        button.addEventListener('click', () => {
            root.classList.add('theme-transition');
            root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
            updateLabel();
            try {
                localStorage.setItem(key, root.dataset.theme);
            } catch {
                // На этой странице тема уже применена.
            }
        });
    });
})();
