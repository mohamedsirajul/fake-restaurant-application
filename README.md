# BiteBox — Food Ordering App

A React + Vite frontend application for browsing restaurants, viewing menus, and placing orders. Integrates with the [Fake Restaurant API](https://fakerestaurantapi.runasp.net/api).

## Features

- **User Auth** — Register and login (API key stored in memory)
- **Restaurants** — Browse restaurants, filter by category/address/name
- **Menu** — View restaurant menus with images, descriptions, and prices
- **Cart** — Add items to cart (persisted in localStorage)
- **Orders** — Place orders (requires login)
- **Admin Panel** — User management, restaurant management, add menu items

## Tech Stack

- **React 18** + **Vite 5**
- **React Router** for navigation
- **Fetch API** with async/await
- Modular structure: `api.js`, `user.js`, `restaurant.js`, `orders.js`, `items.js`

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── api.js              # Reusable fetch helper
├── user.js             # User CRUD, auth
├── restaurant.js       # Restaurants & menu
├── items.js            # Items search
├── orders.js           # Order management
├── context/
│   ├── ApiContext.jsx  # API key & loading state
│   └── CartContext.jsx # Cart (localStorage)
├── components/
│   ├── Layout.jsx
│   └── admin/          # Admin panel components
├── pages/
│   ├── HomePage.jsx
│   ├── RegisterPage.jsx
│   ├── LoginPage.jsx
│   ├── ProductsPage.jsx
│   ├── RestaurantMenuPage.jsx
│   ├── OrderPage.jsx
│   └── AdminPage.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## Routes

| Path | Description |
|------|-------------|
| `/` | Home |
| `/register` | User registration |
| `/login` | Login (get API key) |
| `/products` | Browse restaurants |
| `/restaurant/:id` | Restaurant menu |
| `/order` | Cart & place order |
| `/admin` | Admin panel (login required) |

## API

Base URL: `https://fakerestaurantapi.runasp.net/api`

A Vite proxy is configured for development to avoid CORS issues. See `vite.config.js`.
