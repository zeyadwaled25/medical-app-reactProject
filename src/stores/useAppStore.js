import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Global state: only what several pages share.
// persist() saves it in localStorage, so it survives a refresh.
export const useAppStore = create(
  persist(
    (set) => ({
      // Theme (Navbar button, applied in App.jsx)
      theme: 'light',
      toggleTheme: () =>
        set((prev) => ({ theme: prev.theme === 'light' ? 'dark' : 'light' })),

      // Favorite doctors (DoctorCard, DoctorDetailsPage, DoctorsPage)
      favoriteIds: [],
      toggleFavorite: (id) =>
        set((prev) => ({
          favoriteIds: prev.favoriteIds.includes(id)
            ? prev.favoriteIds.filter((favoriteId) => favoriteId !== id)
            : [...prev.favoriteIds, id],
        })),

      // Profile (ProfilePage writes it, BookAppointmentPage reads it)
      profile: { fullName: '', email: '', phone: '', visitNote: '' },
      updateProfile: (changes) =>
        set((prev) => ({ profile: { ...prev.profile, ...changes } })),
    }),
    { name: 'medical-app' },
  ),
);
