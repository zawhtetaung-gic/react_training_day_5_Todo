# React training day 6

# Section 1 — Styling Components in React

In React, there are **four common ways** to style components. Each approach has its own use cases and advantages.

---

## 📘 Ways to Style Components in React

1. **Inline Styling**
2. **CSS Stylesheet**
3. **CSS Modules**
4. **CSS Libraries** (Tailwind, Bootstrap, etc.)

In this section, we start with **Inline Styling**.

---

## 🎨 1. Inline Styling in React

Inline styling means writing styles **directly inside the JSX element** using the `style` attribute.

### Important Rules for Inline Styles

- Styles are written as a **JavaScript object**
- CSS properties use **camelCase**
  - `font-size` → `fontSize`
  - `background-color` → `backgroundColor`
- Values are usually strings

---

## 📘 Example — Inline Styling

```jsx
const InlineComponent = () => {
  return (
    <div style={{ color: "blue", fontSize: "100px" }}>InlineComponent</div>
  );
};

export default InlineComponent;
```

## 📝 Explanation

- `style={{ ... }}` accepts a **JavaScript object**
- `color: "blue"` sets the text color
- `fontSize: "100px"` sets the font size
- Styles apply **only to this element**

## ✅ Advantages of Inline Styling

- Easy and quick to use
- No separate CSS file required
- Styles are scoped to the element (no global conflicts)

## ❌ Disadvantages of Inline Styling

- **Not reusable**  
  Styles must be written again for every component or element.

- **Hard to manage in large projects**  
  Inline styles quickly make components cluttered and difficult to read.

- **No support for CSS features**, such as:
  - Media queries (`@media`)
  - Pseudo-classes like `:hover`, `:active`, `:focus`
  - Pseudo-elements like `::before`, `::after`

Because of these limitations, inline styling is best suited for **small demos or dynamic styles**, not large-scale applications.

---

## 🎨 Another example of Inline Styling Using a Style Object

In this example, inline styles are defined **inside a JavaScript object** and then applied to a JSX element.

---

### 📘 Code Example

```jsx
const InlineComponent = () => {
  const styles = {
    color: "red",
    fontSize: "100px",
  };

  return <div style={styles}>InlineComponent</div>;
};

export default InlineComponent;
```
