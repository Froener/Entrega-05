import React from "react";
import {
  createContext,
  useState,
  useEffect,
  useMemo,
  useCallback,
} from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      setIsDarkMode(savedTheme === "dark");
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("theme", isDarkMode ? "dark" : "light");
    document.body.style.backgroundColor = isDarkMode ? "#0e0e10" : "#f8fafc";
  }, [isDarkMode]);

  const toggleTheme = useCallback(() => {
    setIsDarkMode((prev) => !prev);
  }, []);

  const theme = useMemo(
    () => ({
      isDarkMode,
      colors: {
        // Header colors
        headerBg: isDarkMode ? "#18181b" : "#f9fafb", // softer than f1f5f9

        // Logo
        logoPrimary: isDarkMode ? "papayawhip" : "#f7c873", // papayawhip-inspired gold

        // Main background
        mainBg: isDarkMode ? "#0e0e10" : "#fdfdfb", // warmer white

        // Input colors
        inputBg: isDarkMode ? "#18181b" : "#ffffff",
        inputBorder: "#cbd5e1",
        inputText: isDarkMode ? "#ffffff" : "#111827",
        inputFocus: isDarkMode ? "#eab308" : "#2563eb", // stronger blue focus

        // Button colors
        buttonBg: isDarkMode ? "#2e2e34" : "#3b82f6", // primary blue
        buttonHover: isDarkMode ? "#3a3a42" : "#2563eb", // deeper hover

        // Text colors
        primaryText: isDarkMode ? "#ffffff" : "#1e293b", // darker slate
        secondaryText: isDarkMode ? "#d1d5db" : "#64748b", // muted slate

        // Card colors
        cardBg: isDarkMode ? "#151518" : "#ffffff",
        cardBorder: isDarkMode ? "#374151" : "#e2e8f0", // softer border

        // Details colors
        detailsBorder: isDarkMode ? "#6b7280" : "#cbd5e1",

        // Error text
        errorText: isDarkMode ? "#ffffff" : "#dc2626",

        // Pagination
        pagination: {
          buttonBase: {
            padding: "8px 12px",
            margin: "0 2px",
            borderRadius: "6px",
            border: "none",
            cursor: "pointer",
            fontSize: "14px",
            fontWeight: "500",
            transition: "all 0.2s ease",
            minWidth: "40px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          },
          active: (themeColors) => ({
            ...themeColors.pagination.buttonBase,
            backgroundColor: themeColors.inputFocus,
            color: "#fff",
          }),
          inactive: (themeColors) => ({
            ...themeColors.pagination.buttonBase,
            backgroundColor: themeColors.buttonBg,
            color: themeColors.primaryText,
          }),
          disabled: (themeColors) => ({
            ...themeColors.pagination.buttonBase,
            backgroundColor: themeColors.cardBorder,
            color: themeColors.secondaryText,
            cursor: "not-allowed",
            opacity: 0.5,
          }),
        },
      },

      getApiKeyInputStyles: (isApiKeyValid) => {
        const colors = theme.colors;
        const baseStyles = {
          backgroundColor: colors.inputBg,
          color: colors.inputText,
        };
        if (isApiKeyValid === true) {
          return {
            ...baseStyles,
            borderColor: "#10b981",
            boxShadow: "0 0 0 2px rgba(16, 185, 129, 0.2)",
          };
        } else if (isApiKeyValid === false) {
          return {
            ...baseStyles,
            borderColor: "#ef4444",
            boxShadow: "0 0 0 2px rgba(239, 68, 68, 0.2)",
          };
        } else {
          return {
            ...baseStyles,
            borderColor: colors.inputBorder,
          };
        }
      },
    }),
    [isDarkMode]
  );

  return (
    <ThemeContext.Provider value={{ ...theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export { ThemeContext };
