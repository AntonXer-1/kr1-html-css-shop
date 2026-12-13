export const shopAccount = (() => {
  const sessionKey = "shopproject-active-profile";
  const profilePrefix = "shopproject-profile:";
  const guestKeys = [
    "shopproject-favorites",
    "shopproject-cart",
    "shopproject-recent",
    "shopproject-kits",
  ];

  function readProfile(login) {
    return JSON.parse(localStorage.getItem(profilePrefix + login) ?? "null");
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
    if (!profile) throw new Error("Профиль недоступен");
    profile.lists[key] = value;
    saveProfile(login, profile);
  }

  async function passwordHash(password, salt) {
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey(
      "raw",
      encoder.encode(password),
      "PBKDF2",
      false,
      ["deriveBits"],
    );
    const hash = await crypto.subtle.deriveBits(
      {
        name: "PBKDF2",
        salt: encoder.encode(salt),
        iterations: 600000,
        hash: "SHA-256",
      },
      key,
      256,
    );
    return Array.from(new Uint8Array(hash), (byte) =>
      byte.toString(16).padStart(2, "0"),
    ).join("");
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

  async function enter(login, password, creating) {
    if (creating) {
      if (!/^[\p{L}\p{N}_.-]{3,32}$/u.test(login) || password.length < 8)
        return "Проверьте логин и пароль.";
      if (!(await register(login, password))) return "Этот логин уже занят.";
    } else {
      const profile = readProfile(login);
      if (
        !profile ||
        (await passwordHash(password, profile.salt)) !== profile.hash
      )
        return "Проверьте логин и пароль.";
      sessionStorage.setItem(sessionKey, login);
    }
  }
  return {
    activeLogin,
    getList,
    setList,
    enter,
    logout: () => sessionStorage.removeItem(sessionKey),
  };
})();
