# ☕ Roasters & Co. - Premium Coffee Shop Landing Page

Welcome to the official repository of **Roasters & Co.**, an elegant, responsive, and interactive single-page website crafted for a premium, modern coffee experience. Designed with aesthetic warmth, seamless interactivity, and fully responsive layouts, this page invites customers to explore rich blends, view dynamic menus, and easily reach out for reservations or inquiries.

Created with passion, clean code, and modern front-end technologies.

---

## ✨ Features

- **Modern & Cozy Aesthetic**: Warm color palette inspired by freshly brewed coffee, deep espresso, and warm cream tones.
- **Interactive Filterable Menu**: Browse through various categories including *Espresso Drinks*, *Cold Brews*, *Pour-Overs*, and *Artisan Pastries* with instant, zero-reload interactive tabs.
- **Smart Customization Modal**: Click on any menu item to open an interactive customization drawer/modal where customers can select their milk preference, sweetness level, and shot extra-options to see real-time price changes.
- **Animated Experience**: Beautiful fade-in transitions, smooth scrolling, and hover effects that elevate the user experience.
- **Interactive Contact & Booking Form**: Fully functional client-side form with success validation overlays and interactive Google Maps placeholder.
- **Customer Testimonials Carousel**: Read cozy feedback from our daily coffee enthusiasts.
- **Fully Responsive Layout**: Crafted with Tailwind CSS to ensure a flawless experience across mobile, tablet, and widescreen desktop screens.

---

## 🛠️ Technology Stack

- **HTML5**: Semantic and accessible markup.
- **Tailwind CSS (via CDN)**: Utility-first, clean CSS framework used for rapid modern UI development.
- **Vanilla JavaScript (ES6+)**: Powers the interactive menu filters, customization modal, review transitions, mobile navigation drawer, and validation systems.
- **Heroicons**: Gorgeous, crisp SVG iconography for modern design fidelity.

---

## 📂 Repository Structure

```bash
coffee-shop-site/
├── index.html     # Main structural layout with Hero, About, Menu, Reviews, & Footer
├── styles.css     # Tailored custom utility styles, scrollbars, and keyframe animations
├── script.js      # Robust application logic, menu filtering, and interactive modals
└── README.md      # Detailed repository guide and documentation
```

---

## 🚀 Quick Start / How to Run

Since this project runs entirely on modern vanilla web technologies, you do not need to install complex dependencies or run servers. 

### Method 1: Open Directly
1. Clone the repository to your local machine:
   ```bash
   git clone https://github.com/github-agent-fleet/coffee-shop-site.git
   ```
2. Navigate to the project directory:
   ```bash
   cd coffee-shop-site
   ```
3. Double-click the `index.html` file or open it in any web browser of your choice!

### Method 2: Live Server (Recommended for developers)
If you are using **VS Code**:
1. Search and install the **Live Server** extension by Ritwick Dey.
2. Click the **"Go Live"** button at the bottom-right of your editor status bar.
3. The browser will automatically open with Hot Module Replacement on saving.

---

## 💡 Key Interactive Features Explained

### 1. Dynamic Menu Customizer
When you select a specialty item, our script triggers a modal allowing real-time add-on configurations (e.g., Oat Milk +$0.50, Extra Espresso Shot +$1.00). The dynamic price calculator keeps calculations smooth and accurate before the user clicks "Order Now".

### 2. Smooth Contact Form Handling
Our Contact Form mimics a real-world booking and message experience. It checks fields dynamically, shows instant input feedback, and replaces the standard alert with an elegant custom success toast that automatically vanishes.

### 3. Responsive Drawer
On mobile displays, the header transforms into an elegant burger menu that slides out dynamically to ensure mobile accessibility is prioritized.

---

## 🎨 Customizing the Palette
To customize the branding of this project to match another cafe, simply edit the color configuration variables in `styles.css` or edit Tailwind's standard classes in `index.html` (e.g., swapping `amber-700` with `emerald-700` for a green tea or matcha concept).

Enjoy your premium cup of code! ☕