# StonksAI — Real-Time Stock Monitoring & AI Signal Platform

A full-stack stock discovery, portfolio tracking, and hybrid AI analysis web application built with **Next.js, React, MongoDB, and a decoupled Python ML/NLP inference service**.

> **Note:** This repository contains the full-stack Next.js web application (`web-client/`). The Python ML/NLP inference microservice (`ai_engine.py`) runs as an independent backend service consumed via REST endpoints.

---

## Why I Built This

Most retail stock platforms fall into two extremes: raw financial charts that leave users guessing what the numbers mean, or black-box "AI stock tips" with zero explanation. **StonksAI** bridges that gap by combining portfolio watchlists and custom price alerts with **explainable hybrid trading signals**—pairing quantitative price-trend forecasting (linear regression) with financial news sentiment analysis (VADER) to generate **Buy / Hold / Sell** recommendations.

---

## System Architecture

```text
┌──────────────────────────────────────────────────────────┐
│                  Next.js Web Client                      │
│  (React • Tailwind CSS • Recharts • NextAuth • Routes)   │
└───────────────┬──────────────────────────┬───────────────┘
                │                          │
                ▼                          ▼
┌───────────────────────────────┐  ┌───────────────────────┐
│           MongoDB             │  │  Python AI Engine     │
│  (Users, Watchlists, Alerts)  │  │  (Flask • ML + VADER) │
└───────────────────────────────┘  └───────────┬───────────┘
                                               │
                                               ▼
                                   ┌───────────────────────┐
                                   │   Yahoo Finance API   │
                                   │  (Market & News Data) │
                                   └───────────────────────┘
```
