// script.js - Responsive Portfolio Functionality

// Mobile menu toggle
function toggleMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('active');
}

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        document.querySelector('.nav-menu').classList.remove('active');
    });
});

// Theme management
function setTheme(themeName) {
    document.documentElement.setAttribute('data-theme', themeName);
    localStorage.setItem('portfolio-theme', themeName);
    updateThemeSwatchSelection(themeName);
}

function updateThemeSwatchSelection(themeName) {
    document.querySelectorAll('.theme-swatch').forEach(btn => btn.classList.remove('selected'));
    const btn = document.querySelector('.theme-swatch.' + themeName);
    if (btn) btn.classList.add('selected');
}

// --- Theme Panel Toggle ---
function toggleThemePanel() {
    const panel = document.getElementById('themePanel');
    panel.classList.toggle('active');
    document.addEventListener('mousedown', function handler(e) {
        if (panel.classList.contains('active') && !panel.contains(e.target) && !e.target.classList.contains('gear-btn') && !e.target.classList.contains('gear-icon')) {
            panel.classList.remove('active');
            document.removeEventListener('mousedown', handler);
        }
    });
}

// --- Theme Color Management ---
function setTheme(themeName) {
    document.documentElement.setAttribute('data-theme', themeName);
    localStorage.setItem('portfolio-theme', themeName);
    updateThemeSwatchSelection(themeName);
}

function updateThemeSwatchSelection(themeName) {
    document.querySelectorAll('.theme-swatch').forEach(btn => btn.classList.remove('selected'));
    const btn = document.querySelector('.theme-swatch.' + themeName);
    if (btn) btn.classList.add('selected');
}

// --- Light/Dark Mode ---
function setLightMode() {
    document.documentElement.removeAttribute('data-theme-mode');
    localStorage.setItem('portfolio-theme-mode', 'light');
    updateModeBtnSelection('light');
}
function setDarkMode() {
    document.documentElement.setAttribute('data-theme-mode', 'dark');
    localStorage.setItem('portfolio-theme-mode', 'dark');
    updateModeBtnSelection('dark');
}
function updateModeBtnSelection(mode) {
    document.querySelectorAll('.theme-mode-btn').forEach(btn => btn.classList.remove('selected'));
    if (mode === 'dark') {
        document.querySelector('.theme-mode-btn[aria-label="Dark Mode"]').classList.add('selected');
    } else {
        document.querySelector('.theme-mode-btn[aria-label="Light Mode"]').classList.add('selected');
    }
}

// --- Load saved theme and mode on page load ---
document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('portfolio-theme') || 'blue';
    setTheme(savedTheme);
    const savedMode = localStorage.getItem('portfolio-theme-mode') || 'light';
    if (savedMode === 'dark') setDarkMode();
    else setLightMode();
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});