# HomeRun Product Listing - Full-Stack Assignment

A React-based product listing page that mimics HomeRun's live "Add to Cart" behavior with dynamic quantity controls and real-time cart updates.

## 🚀 Features

- **Product Grid**: 6 cement products with images, pricing, and discount information
- **Dynamic Add Button**: Transforms into quantity selector after first click
- **Quantity Controls**: 
  - `+/-` buttons for single increment/decrement
  - `>>` button for +5 increment
  - `<<` button for -5 decrement
- **Cart Counter**: Real-time updates in header
- **Error Handling**: Maximum quantity limits with user-friendly messages
- **Responsive Design**: Works on desktop and mobile devices

## 🛠️ Tech Stack

- **Frontend**: React 18
- **Styling**: Tailwind CSS
- **State Management**: React Hooks (useState, useCallback)
- **Build Tool**: Create React App

## 📦 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd homerun
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Header.js          # Header with cart counter
│   ├── ProductCard.js     # Individual product card with controls
│   └── ProductGrid.js     # Grid layout for products
├── hooks/
│   └── useCart.js         # Cart state management hook
├── data/
│   └── products.js        # Static product data
├── App.js                 # Main application component
├── index.js              # React entry point
└── index.css             # Tailwind CSS imports
```

## 🎯 Key Implementation Details

### Cart State Management
- Uses custom `useCart` hook for isolated state management
- Maintains quantity per product ID
- Handles error states for maximum quantity limits

### Product Card Behavior
- **Initial State**: Green "Add" button (#328616)
- **After Add**: Transforms to quantity controls `[<<] [-] [Qty] [+] [>>]`
- **Quantity 0**: Reverts to "Add" button state
- **Max Limit**: Disables increment buttons and shows error message

### Real-time Updates
- Cart counter updates immediately on any quantity change
- Error messages appear/disappear based on quantity limits
- Button states reflect current quantity and limits

## 🎨 Design Specifications

- **Primary Color**: #328616 (HomeRun Green)
- **Layout**: Responsive grid (1-4 columns based on screen size)
- **Typography**: Clean, modern font stack
- **Interactions**: Smooth hover states and transitions

## 📱 Responsive Design

- **Mobile**: Single column layout
- **Tablet**: 2-column layout
- **Desktop**: 3-4 column layout
- **Large Desktop**: 4 column layout

## 🧪 Testing the Application

1. **Add Products**: Click "Add" button on any product
2. **Increment/Decrement**: Use +/- buttons to adjust quantity
3. **Fast Controls**: Use >> (+5) and << (-5) for bulk changes
4. **Cart Counter**: Verify header updates in real-time
5. **Max Limit**: Try to exceed 20 quantity limit
6. **Reset**: Decrease quantity to 0 to see "Add" button return

## 🔧 Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## 📋 Assignment Requirements Fulfilled

✅ Product grid with 4-6 cement products  
✅ Dynamic "Add" button transformation  
✅ Quantity controls [<<] [-] [Qty] [+] [>>]  
✅ Real-time cart counter updates  
✅ Maximum quantity limits (20 per product)  
✅ Error handling with user messages  
✅ Clean component architecture  
✅ Responsive design  
✅ HomeRun green color (#328616)  
