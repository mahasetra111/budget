# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
# Budget App

Une application de gestion de budget avec un backend Express + PostgreSQL et un frontend React.

## Prérequis
- Node.js
- PostgreSQL

## Installation
1. Clone le repo : `git clone <url>`
2. Backend :
   - `cd backend`
   - `npm install`
   - Crée un fichier `.env` avec les variables (voir `.env.example`)
   - Crée la base de données et les tables (voir SQL ci-dessous)
   - `npm start`
3. Frontend :
   - `cd frontend`
   - `npm install`
   - `npm run dev`

## Configuration de la base de données
```sql
CREATE DATABASE budget_app;
\c budget_app

CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  full_name VARCHAR(255),
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  monthly_budget NUMERIC DEFAULT 0
);

CREATE TABLE expenses (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  category VARCHAR(255),
  type VARCHAR(50),
  amount NUMERIC NOT NULL,
  date DATE NOT NULL,
  description TEXT
);

CREATE TABLE revenues (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  source VARCHAR(255),
  type VARCHAR(50),
  amount NUMERIC NOT NULL,
  date DATE NOT NULL,
  description TEXT
);