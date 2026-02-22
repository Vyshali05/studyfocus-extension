# StudyFocus – Distraction Control Chrome Extension

StudyFocus is a Chrome extension engineered to reduce cognitive distractions on YouTube by creating an attention-preserving learning environment. The extension dynamically modifies the interface to suppress engagement-optimized elements that interfere with focused educational viewing.

---

## Overview

Modern content platforms prioritize user engagement and retention, often at the expense of sustained attention. While YouTube is widely used for learning, its recommendation systems, comment modules, and short-form content frequently disrupt concentration.

StudyFocus introduces a behavioral-aware interface modification layer that detects educational viewing contexts and selectively minimizes distraction-heavy UI components. The extension preserves the primary learning workflow while reducing attention leakage.

---

## Problem Statement

When users access YouTube for educational purposes, they are commonly diverted by:

- Related video recommendations
- Comment sections
- Shorts modules
- Autoplay mechanisms

These components are designed for engagement amplification rather than focus preservation. StudyFocus addresses this challenge through context-aware distraction suppression and relevance filtering.

---

## Key Features

- Heuristic-based educational video detection  
- Dynamic DOM manipulation & UI suppression  
- Learning-aware recommendation filtering  
- Channel/context control logic  
- Focus session tracking & persistence  

---

## Technical Design

StudyFocus is built using Chrome Extension Manifest V3 architecture with runtime content scripts for DOM rewriting. Since YouTube operates as a Single Page Application (SPA), the extension uses a MutationObserver-driven execution model to maintain consistent behavior across dynamic page transitions.

Core mechanisms include:

- CSS injection for distraction suppression  
- Metadata parsing for contextual detection  
- Client-side recommendation filtering heuristics  
- Chrome Storage API for state persistence & analytics  

---

## Technology Stack

- JavaScript (ES6)
- Chrome Extension APIs (Manifest V3)
- DOM Manipulation & Mutation Observers
- Chrome Storage API
- Client-side Interface Control

---

## Installation

1. Clone the repository  
2. Open Chrome → `chrome://extensions/`  
3. Enable **Developer Mode**  
4. Click **Load Unpacked**  
5. Select the project folder  

---

## Use Case

StudyFocus is designed for students, self-learners, and professionals who use YouTube for structured learning and wish to minimize algorithmic distractions.

---

## Future Enhancements

- Machine learning-based video classification  
- Pomodoro-driven focus engine  
- Advanced distraction analytics dashboard  
- Custom rule engine for learning contexts  
- Cross-browser support  

---

## Motivation

This project explores the intersection of interface design, user attention, and behavioral engineering. It demonstrates practical browser-level control techniques for improving focus in attention-competitive environments.

---

## License

This project is intended for educational and demonstration purposes.