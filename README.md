# <img src="./src/assets/logo.png" width="40" height="40" valign="middle" /> Product List App

[![React](https://img.shields.io/badge/React-19.0-blue?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.0-646CFF?logo=vite)](https://vitejs.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Невеликий навчальний React-проєкт для керування списком продуктів. Застосунок дозволяє переглядати список товарів у вигляді карток та додавати нові товари через інтерактивну форму.

---

## ✨ Основні можливості (Key Features)

- 📦 **Відображення списку**: Вивід карток продуктів з ціною та категорією.
- ➕ **Додавання товарів**: Зручна форма для створення нових позицій у реальному часі.
- 📱 **Адаптивний дизайн**: Сітка карток на CSS Grid, що підлаштовується під будь-який екран.
- 🎨 **Сучасний UI**: Hover-ефекти, плавні анімації та приємна тінізація.
- 🛡️ **Типізація**: Повна підтримка TypeScript для надійності коду.

## 🏗️ Структура проєкту (Project Structure)

```text
src/
├── assets/           # Статичні файли (логотип, зображення)
├── components/       # Компоненти інтерфейсу
│   ├── AddProductForm.tsx  # Форма додавання нового продукту
│   ├── ProductItem.tsx     # Картка окремого продукту
│   └── ProductList.tsx     # Контейнер для списку карток
├── App.tsx           # Головний компонент та бізнес-логіка
├── App.css           # Глобальні та компонентні стилі
├── main.tsx          # Точка входу в застосунок
└── index.css         # Базові стилі та скидання (reset)
```

## 🚀 Як запустити (Getting Started)

1. **Клонувати репозиторій**:
   ```bash
   git clone <url-репозиторію>
   ```

2. **Встановити залежності**:
   ```bash
   npm install
   ```

3. **Запустити сервер розробки**:
   ```bash
   npm run dev
   ```

4. **Відкрити в браузері**:
   Перейдіть за посиланням `http://localhost:5173`.

## 🛠️ Технологічний стек (Tech Stack)

- **React 19**: Використання сучасних хуків та підходів.
- **TypeScript**: Типізація пропсів та об'єктів даних.
- **Vite**: Швидка збірка та HMR.
- **CSS Grid & Flexbox**: Сучасна та гнучка верстка.

## 🎓 Чого навчає цей проєкт (Learning Goals)

- Передача даних через **Props** (App -> ProductList -> ProductItem).
- Робота зі **State** (useState) для керування списком даних.
- Обробка подій у формах.
- Використання методу `map()` та унікальних ключів (`key`).
- Створення адаптивної сітки без використання сторонніх бібліотек.

---

Створено для навчання та практики основ React. 🚀
