import React, { createContext, useContext, useState } from 'react';
import type { Theme, ThemeMode } from '@/types';

const defaultTheme: Theme = {
    id: 'default',
    name: 'Default',
    colors: {
        background: '0 0% 100%',
        foreground: '222.2 84% 4.9%',
        primary: '221.2 83.2% 53.3%',
        secondary: '210 40% 96.1%',
        accent: '210 40% 96.1%',
        muted: '210 40% 96.1%',
        border: '214.3 31.8% 91.4%',
        destructive: '0 84.2% 60.2%',
    },
};

const availableThemes: Theme[] = [defaultTheme];

interface ThemeContextValue {
    theme: Theme;
    themeMode: ThemeMode;
    availableThemes: Theme[];
    setTheme: (theme: Theme) => void;
    setThemeMode: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
    theme: defaultTheme,
    themeMode: 'system',
    availableThemes,
    setTheme: () => { },
    setThemeMode: () => { },
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [theme, setTheme] = useState<Theme>(defaultTheme);
    const [themeMode, setThemeMode] = useState<ThemeMode>('system');

    return (
        <ThemeContext.Provider value={{ theme, themeMode, availableThemes, setTheme, setThemeMode }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    return useContext(ThemeContext);
}
