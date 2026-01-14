# Payment Success & State System

A beautiful, interactive payment system built with React, TypeScript, Framer Motion, and Tailwind CSS. Features Gen Z Fintech aesthetic with smooth micro-interactions and a vibrant blue/cyan/teal color theme.

## Features

### 1. Animated Balance Card
- Real-time balance counter with smooth number animations
- Animated background pattern
- Interactive Send/Receive buttons
- Beautiful cyan-to-blue gradient design

### 2. Payment Method Selector
- Expandable dropdown with smooth animations
- Multiple payment options (Cards, Wallets, Bank)
- Visual selection feedback
- Staggered animation effects

### 3. Pay Button
A morphing button that transitions through multiple states:
- **Idle**: Gradient cyan-to-blue button
- **Processing**: Spinner animation with "Processing..." text
- **Success**: Green checkmark that expands to fill the entire screen
- **Error**: Shake animation with "Try Again" message

### 4. Progress Steps Indicator
- Multi-step payment flow visualization
- Animated progress bar
- Interactive step navigation
- Pulsing animation on current step

### 5. Recent Transactions
A list of transactions with smooth layout animations:
- Delete any transaction to see surrounding items smoothly slide into place
- Uses Framer Motion's `layout` prop for automatic layout animations
- Beautiful gradient cards with hover effects

### 6. Swipe to Pay Card
An interactive payment card with gesture support:
- Drag the button to the right to pay
- Visual feedback as you swipe (background fills with green gradient)
- Processing state with spinner
- Success state with checkmark
- Reset functionality

### 7. Toast Notification System
- Success, error, warning, and info notifications
- Smooth slide-in animations
- Auto-dismiss after 3 seconds
- Beautiful glass morphism design

### 8. Confetti Animation
- Celebratory confetti on payment success
- 50 colorful particles with physics
- Smooth fade in/out effects

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Framer Motion** - Animation library
- **Tailwind CSS** - Styling
- **Vite** - Build tool

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser to the URL shown in the terminal (usually `http://localhost:5173`)

## Project Structure

```
src/
  ├── components/
  │   ├── PayButton.tsx          # Morphing pay button
  │   ├── RecentTransactions.tsx # Transaction list with layout animations
  │   └── SwipeToPayCard.tsx     # Swipe gesture card
  ├── App.tsx                    # Main app component
  ├── main.tsx                   # Entry point
  └── index.css                  # Global styles
```

## Design Aesthetic

- **Dark mode** with gradient backgrounds
- **Vibrant colors**: Cyan, blue, teal gradients (updated theme!)
- **Rounded corners**: 2xl and 3xl border radius
- **Glass morphism**: Backdrop blur effects
- **Smooth animations**: Spring physics and easing curves
- **Micro-interactions**: Hover effects, tap feedback, and state transitions

Enjoy the smooth micro-interactions! 🎨✨
