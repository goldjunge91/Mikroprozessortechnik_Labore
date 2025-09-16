# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a microprocessor technology (Mikroprozessortechnik) educational project containing:
- An interactive HTML-based practice tool for learning microprocessor concepts
- Educational materials and PDFs in German covering various microprocessor topics

## Main Components

### Core Application
- `microprocessor-practice-tool.html` - Single-file interactive learning application with embedded HTML, CSS, and JavaScript
  - Self-contained educational tool for practicing microprocessor concepts
  - Three main topic areas: Bitoperationen (Bit Operations), Serielle Übertragung (Serial Transmission), Frame-Konvertierung (Frame Conversion)
  - Features multiple choice and input-based questions with explanations
  - Built with vanilla HTML/CSS/JavaScript, no external dependencies

### Educational Materials
- `vorlesung/` directory contains PDF handouts and worksheets covering:
  - GPIO Ports, ADC, UART, Timers, Interrupts
  - Machine-level instructions and embedded C programming
  - Practice exercises and solutions

## Architecture

The main application follows a single-file architecture:
- **HTML Structure**: Container-based layout with topic selector, question area, and navigation
- **CSS Styling**: Embedded responsive design with animations and visual feedback
- **JavaScript Logic**: Question management system with three topic modules
  - State management for current topic, question index, score, and answered questions
  - Dynamic content rendering for different question types
  - Progress tracking and visual feedback systems

## Key Features

### Question System
- Multiple choice questions with instant feedback
- Input-based questions requiring exact answers
- Visual explanations with bit manipulation diagrams
- Progress tracking and score calculation

### Topic Areas
1. **Bitoperationen**: Binary operations (AND, OR, XOR, NOT, shift operations)
2. **Serielle Übertragung**: RS232 communication, baud rates, voltage levels
3. **Frame-Konvertierung**: ASCII encoding/decoding, character conversion

## Development Notes

- This is a static educational project with no build system or dependencies
- All functionality is contained within the single HTML file
- Content is in German language
- No server-side components or external APIs required
- Can be opened directly in any modern web browser