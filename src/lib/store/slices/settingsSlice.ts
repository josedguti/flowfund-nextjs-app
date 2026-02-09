export interface AppSettings {
  currency: string;
  monthStartDay: number;
  hasCompletedOnboarding: boolean;
}

export interface SettingsSlice {
  settings: AppSettings;
  updateSettings: (settings: Partial<AppSettings>) => void;
  completeOnboarding: () => void;
}

export const createSettingsSlice = (set: any): SettingsSlice => ({
  settings: {
    currency: 'USD',
    monthStartDay: 1,
    hasCompletedOnboarding: false,
  },
  updateSettings: (newSettings) =>
    set((state: any) => ({
      settings: {
        ...state.settings,
        ...newSettings,
      },
    })),
  completeOnboarding: () =>
    set((state: any) => ({
      settings: {
        ...state.settings,
        hasCompletedOnboarding: true,
      },
    })),
});
