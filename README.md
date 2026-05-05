# Aurelius - Modern Gilded Jewelry Website

A modern, responsive e-commerce website for contemporary luxury jewellery.

## Project Structure

```
theme_aurelius/
├── index.html          # Main HTML file with full page structure
├── styles.css          # Complete styling with gold (#d4af37) theme
├── script.js           # Interactive features and cart functionality
├── .vscode/
│   └── mcp_settings.json  # MCP server configuration
└── screens/            # Exported screens directory
```

## Features

### 🎨 Design System
- **Color Palette**: Premium gold (#d4af37), dark charcoal (#2c2c2c), soft cream (#f9f7f4)
- **Typography**: Inter/Google Sans with elegant hierarchy
- **Component Library**: Consistent buttons, cards, forms, and layouts

### 📱 Pages & Sections

1. **Navigation Bar**
   - Sticky header with Aurelius branding
   - Navigation links (Home, Collections, About, Contact)
   - Shopping cart icon with item counter
   - Smooth scroll navigation

2. **Hero Section**
   - Eye-catching headline: "Timeless Elegance"
   - Subheading and CTA button
   - Modern gradient background
   - Responsive two-column layout

3. **Collections**
   - Filter by category: All, Rings, Necklaces, Earrings, Bracelets
   - Product grid with responsive layout
   - 8 curated jewelry pieces
   - Add to cart functionality
   - Product cards with hover animations

4. **Product Cards**
   - Product icon/emoji representation
   - Category badges
   - Price display ($1,299 - $2,899 range)
   - Quick "Add to Cart" button
   - Description text

5. **About Section**
   - Company story and values
   - Ethically sourced materials highlight
   - Key features:
     ✓ Ethically sourced materials
     ✓ Handcrafted by artisans
     ✓ Lifetime warranty
     ✓ Free international shipping

6. **Contact Section**
   - Contact form (Name, Email, Message)
   - Contact information:
     📍 Location: New York, USA
     📧 Email: hello@aurelius.com
     📞 Phone: +1 (555) 123-4567
   - Form validation and notifications

7. **Shopping Cart Modal**
   - View and manage cart items
   - Update quantities
   - Remove items
   - Display total
   - Proceed to checkout button
   - LocalStorage persistence

8. **Footer**
   - Brand info
   - Quick links
   - Social media links
   - Copyright notice

## Product Catalog

```javascript
Products include:
1. Solitaire Gold Ring - $2,499
2. Pearl Pendant - $1,899
3. Diamond Studs - $1,299
4. Gold Bracelet - $1,599
5. Rose Gold Ring - $1,799
6. Tennis Bracelet - $2,199
7. Emerald Necklace - $2,899
8. Drop Earrings - $899
```

## Interactive Features

### Cart Management
- **Add to Cart**: Increment quantity or add new items
- **Remove from Cart**: Delete items
- **Update Quantity**: Change quantity in cart modal
- **Persistent Storage**: Cart saved in browser localStorage
- **Cart Counter**: Real-time update of item count

### Filtering
- Category-based product filtering
- Active filter button highlighting
- Smooth transitions between filters

### Notifications
- Toast notifications for user actions
- Slide-in/out animations
- Auto-dismiss after 3 seconds

### Contact Form
- Form validation
- Submission handling
- Success notification

## Responsive Design

- **Desktop**: Full-featured layout with 2-column sections
- **Tablet**: Adjusted grid columns and spacing
- **Mobile**: Single column, optimized touch targets

Media breakpoint: 768px

## Color System

| Color | Hex | Usage |
|-------|-----|-------|
| Gold | #d4af37 | Primary accent, buttons, headings |
| Charcoal | #2c2c2c | Text, dark backgrounds |
| Cream | #f9f7f4 | Background, light sections |
| White | #fff | Cards, modals, text background |
| Gray | #666 | Secondary text, borders |

## Typography

- **Headlines**: Inter/Google Sans, weights 600-700
- **Body Text**: Inter/Google Sans, weight 400-500
- **Sizes**: 0.8rem to 3.5rem with 1.2-1.8 line height

## Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Getting Started

1. Open `index.html` in your browser
2. Browse the collections
3. Add items to your cart
4. Fill out the contact form
5. Cart data persists using localStorage

## Files

- **index.html** (550 lines): Complete semantic HTML structure
- **styles.css** (750+ lines): Comprehensive styling with animations
- **script.js** (400+ lines): JavaScript functionality and cart management

## Future Enhancements

- Product detail pages
- User accounts and wishlist
- Payment integration
- Image gallery for products
- Customer reviews section
- Blog section
- Subscription for new products
- Live chat support

## License

© 2024 Aurelius Jewellery. All rights reserved.
# aurelius
