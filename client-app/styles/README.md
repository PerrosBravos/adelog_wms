# SCSS Architecture - White Label Theming System

## Overview

This project uses a custom SCSS architecture with CSS variables for white-label theming. This allows easy customization for different clients without code changes.

## Directory Structure

```
styles/
├── abstracts/
│   ├── _variables.scss    # CSS custom properties + SCSS vars
│   └── _mixins.scss        # Reusable mixins
├── base/
│   └── _base.scss          # Base element styles
├── components/
│   ├── _buttons.scss
│   ├── _forms.scss
│   ├── _cards.scss
│   └── _tables.scss
├── layout/
│   ├── _sidebar.scss
│   ├── _header.scss
│   └── _containers.scss
├── themes/
│   ├── _default.scss       # Default blue theme
│   └── _custom-example.scss # Example custom theme
└── main.scss               # Main entry point
```

## How to Customize for a Client

### Option 1: CSS Variable Overrides (Recommended)

Create a new theme file in `styles/themes/`:

```scss
// styles/themes/_client-name.scss
:root {
  --color-primary: #YOUR_COLOR;
  --color-secondary: #YOUR_COLOR;
  // ... override any CSS variable
}
```

Then import it in `main.scss`:

```scss
@import "themes/client-name";
```

### Option 2: Runtime CSS Injection

For dynamic themes (selected by user or loaded from API):

```javascript
// In your app
const applyTheme = (colors) => {
  document.documentElement.style.setProperty("--color-primary", colors.primary);
  document.documentElement.style.setProperty(
    "--color-secondary",
    colors.secondary,
  );
};
```

## Available CSS Variables

See `styles/abstracts/_variables.scss` for the full list:

- **Colors**: `--color-primary`, `--color-secondary`, `--color-success`, etc.
- **Spacing**: `--spacing-xs` to `--spacing-3xl`
- **Typography**: `--font-size-*`, `--font-weight-*`
- **Borders**: `--border-radius-*`
- **Shadows**: `--shadow-sm` to `--shadow-xl`

## Component Class Names (BEM)

### Buttons

```html
<button class="btn btn--primary">Primary</button>
<button class="btn btn--secondary btn--lg">Large Secondary</button>
```

### Forms

```html
<div class="form__group">
  <label class="form__label">Name</label>
  <input class="form__input" />
</div>
```

### Cards

```html
<div class="card">
  <div class="card__header">
    <h3 class="card__title">Title</h3>
  </div>
  <div class="card__body">Content</div>
</div>
```

### Tables

```html
<div class="table">
  <table>
    ...
  </table>
</div>
```

## Migration from Tailwind

When converting components, replace:

- `className="bg-primary text-white p-4"` → `className="btn btn--primary"`
- `className="flex items-center justify-between"` → `className="flex flex--between"`

Use mixins in SCSS when possible:

```scss
.my-component {
  @include flex-center;
  @include card;
}
```

## Development

The SCSS is compiled automatically by Next.js during development and build.

To modify styles:

1. Edit the appropriate SCSS file
2. Changes auto-reload in dev mode
3. Production build will optimize and minify CSS
