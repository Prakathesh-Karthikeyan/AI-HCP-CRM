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
