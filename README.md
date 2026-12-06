# Scientific Calculator

A responsive, browser-based scientific calculator built with plain HTML, CSS and JavaScript. No frameworks or libraries, no installation needed.

**Live demo:** [PASTE YOUR LIVE SERVER LINK HERE](PASTE-YOUR-LIVE-LINK-HERE)

## Features

- Basic arithmetic: `+`, `−`, `×`, `÷` and decimals
- Brackets `( )` and the constants π and e
- Trigonometry in degrees: `sin`, `cos`, `tan`, `asin`, `acos`, `atan`
- Logarithms and exponentials: `log` (base 10), `ln`, `exp`
- Powers and roots: `√x`, `x²`, `x³`
- `abs` and factorial (`n!`)
- Memory keys: `MC`, `MR`, `M+`, `M−`
- `AC` to clear everything and `DEL` to delete the last character
- Fraction output: exact results are shown as fractions (for example `1/3 + 1/4` gives `7/12`)
- History line showing the last evaluated expression
- Error handling: invalid expressions show `Error` instead of breaking the page
- Keyboard support
- Responsive dark-theme layout for desktop and mobile

## Keyboard shortcuts

| Key | Action |
|---|---|
| `0`–`9`, `+`, `-`, `*`, `/`, `(`, `)`, `.` | Type into the display |
| `Enter` | Calculate |
| `Backspace` | Delete the last character |
| `Esc` | Clear everything |

## Technologies used

- HTML5
- CSS3 (Grid, `clamp()` for responsive sizing)
- JavaScript (ES6)
- Git & GitHub Pages

## Project structure

```
├── index.html     # Page structure and calculator buttons
├── styles.css     # Theme, layout and responsive styles
├── script.js      # Calculator logic
└── favicon.png    # Browser tab icon
```

## How to run locally

1. Download or clone this repository:
   ```bash
   git clone https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
   ```
2. Open the project folder.
3. Double-click `index.html` to open it in your browser.

## How it works

- Button presses build an expression string in the display.
- `convertExpression()` uses regular expressions to turn the on-screen text (for example `sqrt(`, `ln(`, `^`) into valid JavaScript.
- `calculate()` evaluates the expression inside a `try/catch` block and shows the result, or `Error` if something fails.
- `toFraction()` finds a simple fraction that matches the result, so values like 0.5 are shown as `1/2`.

## Future improvements

- DEG / RAD toggle
- Calculation history panel
- A safer custom expression parser instead of `Function()`
- Buttons for `xʸ`, cube root and hyperbolic functions
- Light theme and a theme switch
- Installable offline app (PWA)

## Author

**YOUR NAME**
GitHub: [@YOUR-USERNAME](https://github.com/YOUR-USERNAME)
