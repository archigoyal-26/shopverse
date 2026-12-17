// SIMULATED: locally registered users. Stored in localStorage only (never sent to DummyJSON).
import { STORAGE_KEYS } from '@/shared/constants';
import { storage } from '@/shared/utils/storage';

async function hash(text) {
  if (globalThis.crypto?.subtle) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
  }
  return btoa(unescape(encodeURIComponent(text))); // fallback for insecure contexts (demo only)
}

const readUsers = () => storage.get(STORAGE_KEYS.DEMO_USERS, []);
const strip = ({ passwordHash, ...user }) => user; // eslint-disable-line no-unused-vars

export const demoUserService = {
  async register({ firstName, lastName, username, email, password }) {
    const users = readUsers();
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) throw new Error('An account with this email already exists.');
    if (users.some((u) => u.username.toLowerCase() === username.toLowerCase())) throw new Error('This username is already taken.');
    const user = {
      id: `demo-${Date.now()}`,
      firstName,
      lastName,
      username,
      email,
      phone: '',
      image: '',
      createdAt: new Date().toISOString(),
      passwordHash: await hash(password),
    };
    storage.set(STORAGE_KEYS.DEMO_USERS, [...users, user]);
    return strip(user);
  },

  /** Returns the user, or null when no local account matches (caller then tries the API). */
  async authenticate(identifier, password) {
    const id = identifier.trim().toLowerCase();
    const user = readUsers().find((u) => u.username.toLowerCase() === id || u.email.toLowerCase() === id);
    if (!user) return null;
    if (user.passwordHash !== (await hash(password))) throw new Error('Incorrect password.');
    return strip(user);
  },
};
