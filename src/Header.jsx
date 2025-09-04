import React, { useState } from "react";
import {
  FaSearch,
  FaRegHourglass,
  FaRegHeart,
  FaHeart,
  FaMoon,
  FaSun,
  FaMugHot,
  FaBars,
  FaTimes,
  FaQuestionCircle,
} from "react-icons/fa";
import { useTheme } from "./useTheme";
import { Link } from "react-router-dom";

const Header = ({
  movieTitle,
  setMovieTitle,
  loading,
  location,
  handleFavoritesToggle,
  handleKeyDown,
  apiKey,
  handleApiKeyChange,
  isApiKeyValid,
  handleSearch,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { colors, isDarkMode, toggleTheme, getApiKeyInputStyles } = useTheme();

  return (
    <header
      className="w-full z-50 md:sticky md:top-0 shadow-md"
      style={{ backgroundColor: colors.headerBg }}>
      <nav className="py-2.5 px-4 md:px-6 flex items-center justify-between gap-2">
        {/* Logo left */}

        <Link to="/">
          <figure className="flex items-center shrink-0">
            <h2
              style={{ color: colors.logoPrimary }}
              className="text-2xl md:text-3xl font-bold mr-2 hidden sm:block">
              CineBrew
            </h2>
            <FaMugHot size={"2rem"} color={colors.logoPrimary} />
          </figure>
        </Link>

        {/* Search bar */}
        <div className="flex flex-1 justify-center items-center gap-4">
          <div className="flex w-full md:w-[70%] lg:w-[60%] xl:w-[50%] min-w-2xs">
            <input
              className="px-2 border h-10 rounded-l-md w-full focus:outline-none focus:ring-2 focus:ring-[#d8b479] z-10"
              style={{
                backgroundColor: colors.inputBg,
                borderColor: colors.inputBorder,
                color: colors.inputText,
              }}
              type="text"
              value={movieTitle}
              onChange={(e) => setMovieTitle(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search..."
            />
            <button
              className="h-10 w-11 border border-l-0 rounded-r-md flex items-center justify-center"
              onClick={handleSearch}
              disabled={loading || movieTitle.trim() === ""}
              style={{
                backgroundColor: colors.buttonBg,
                borderColor: colors.inputBorder,
              }}>
              {loading ? (
                <FaRegHourglass
                  size={18}
                  color={colors.primaryText}
                  className="animate-spin-slow"
                />
              ) : (
                <FaSearch size={18} color={colors.primaryText} />
              )}
            </button>
          </div>

          {/* API Key input – desktop */}
          <div className="hidden md:flex">
            <input
              className="px-2 border h-10 rounded-md w-40 focus:outline-none focus:ring-2 focus:ring-[#d8b479]"
              style={getApiKeyInputStyles(isApiKeyValid)}
              type="text"
              value={apiKey}
              onChange={(e) => handleApiKeyChange(e.target.value)}
              placeholder="Your OMDb API Key"
            />
            <button className="ml-2">
              <a
                href="https://www.omdbapi.com/apikey.aspx"
                target="_blank"
                rel="noopener noreferrer">
                <FaQuestionCircle size={"1.5rem"} color={colors.primaryText} />
              </a>
            </button>
          </div>
        </div>

        {/* Right side icons (desktop only) */}
        <div className="flex items-center gap-4">
          <div className="hidden md:flex justify-end gap-4 items-center">
            {/* Favorites */}
            <button
              onClick={handleFavoritesToggle}
              className="px-4 py-2 rounded-md hover:opacity-80 cursor-pointer flex items-center"
              style={{
                color: colors.primaryText,
                backgroundColor: colors.buttonBg,
              }}>
              {location.pathname === "/favorites" ? (
                <FaHeart size={"1.5rem"} />
              ) : (
                <FaRegHeart size={"1.5rem"} />
              )}
            </button>

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="px-4 py-2 rounded-md hover:opacity-80 cursor-pointer"
              style={{
                color: colors.primaryText,
                backgroundColor: colors.buttonBg,
              }}>
              {isDarkMode ? (
                <FaSun size={"1.5rem"} />
              ) : (
                <FaMoon size={"1.5rem"} />
              )}
            </button>
          </div>
        </div>

        {/* Hamburger for mobile (only favorites + theme) */}
        <button
          className="md:hidden text-2xl"
          style={{ color: colors.primaryText }}
          onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div
          className="flex flex-col gap-4 px-6 pb-4 md:hidden"
          style={{ backgroundColor: colors.headerBg }}>
          {/* API Key */}
          <div className="flex flex-col gap-2 mt-2 md:hidden">
            <input
              className="px-2 border h-10 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-[#d8b479]"
              style={getApiKeyInputStyles(isApiKeyValid)}
              type="text"
              value={apiKey}
              onChange={(e) => handleApiKeyChange(e.target.value)}
              placeholder="API key"
            />
          </div>

          {/* Favorites */}
          <button
            onClick={handleFavoritesToggle}
            className="px-4 py-2 rounded-md hover:opacity-80 cursor-pointer flex items-center justify-center"
            style={{
              color: colors.primaryText,
              backgroundColor: colors.buttonBg,
            }}>
            {location.pathname === "/favorites" ? (
              <FaHeart size={"1.5rem"} />
            ) : (
              <FaRegHeart size={"1.5rem"} />
            )}
            <span className="ml-2">Favorites</span>
          </button>

          {/* Theme */}
          <button
            onClick={toggleTheme}
            className="px-4 py-2 rounded-md hover:opacity-80 cursor-pointer flex items-center justify-center"
            style={{
              color: colors.primaryText,
              backgroundColor: colors.buttonBg,
            }}>
            {isDarkMode ? (
              <FaSun size={"1.5rem"} />
            ) : (
              <FaMoon size={"1.5rem"} />
            )}
            <span className="ml-2">Theme</span>
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
