# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


# AI-Powered HCP CRM System Developed by Prakathesh Karthikeyan

## Overview
An AI-powered Healthcare Professional Customer Relationship Management system that allows medical representatives to log, analyze, and manage HCP interactions using Artificial Intelligence.

## Features
- AI Interaction Analysis
- AI Data Extraction
- Auto-fill CRM Form
- Interaction History
- Edit/Delete Interactions
- Dashboard Analytics
- Export Data
- Sentiment Analysis

## Tech Stack

### Frontend
- React.js
- Axios
- React Toastify
- CSS

### Backend
- FastAPI
- Python
- LangGraph
- LangChain
- Groq LLM

### Database
- SQLite

## AI Workflow

User Interaction
↓
Groq LLM
↓
Extract Structured Data
↓
Auto Fill Form
↓
Save to Database
↓
Dashboard Analytics

## Installation

### Backend

pip install -r requirements.txt

uvicorn app.main:app --reload

### Frontend

npm install

npm run dev

## Future Improvements

- Authentication
- Role-based Access
- PDF Reports
- Email Notifications
- Advanced AI Recommendations

## Author

Prakathesh Karthikeyan