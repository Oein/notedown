import "./style.css";
import "./modules/notedown/highlight-theme.css";
import {
  parseNotedown,
  NotedownRenderer,
  NotedownHighlighter,
  highlighterLoader,
} from "./modules/notedown";
import type { NotedownContentItem } from "./modules/notedown";

// Add MathJax script for LaTeX support
function loadMathJax() {
  const script = document.createElement("script");
  script.src = "https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js";
  script.async = true;
  document.head.appendChild(script);

  // Configure MathJax
  (window as any).MathJax = {
    tex: {
      inlineMath: [["$", "$"]],
      displayMath: [["$$", "$$"]],
    },
    options: {
      enableMenu: false,
    },
  };
}

// Load MathJax
loadMathJax();

// Set up the HTML structure
document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
  <div class="notedown-demo">
    <h1>Notedown HTML Builder Demo</h1>
    <p>Enter notedown syntax on the left and see the rendered HTML output on the right.</p>
    
    <div class="demo-container">
      <div class="input-section">
        <h2>Notedown Input</h2>
        <textarea id="notedown-input" placeholder="Enter your notedown content here...">\\meta title=Code Highlighting Demo
\\meta author=Notedown User

# Code Syntax Highlighting with Notedown

~# Demonstrating multiple language support using highlight.js

This document showcases syntax highlighting for multiple programming languages using the highlight.js integration.

## JavaScript Example

\`\`\`javascript
// This is a JavaScript example
function calculateTotal(items) {
  return items
    .map(item => item.price * item.quantity)
    .reduce((total, value) => total + value, 0);
}

const shoppingCart = [
  { name: 'Apple', price: 1.20, quantity: 4 },
  { name: 'Orange', price: 0.95, quantity: 6 }
];

console.log(\`Total: $\${calculateTotal(shoppingCart).toFixed(2)}\`);
\`\`\`

## Python Example

\`\`\`python
# This is a Python example
def fibonacci(n):
    """Return the nth Fibonacci number"""
    if n <= 1:
        return n
    else:
        return fibonacci(n-1) + fibonacci(n-2)

# Print the first 10 Fibonacci numbers
for i in range(10):
    print(f"Fibonacci({i}) = {fibonacci(i)}")
\`\`\`

## HTML/CSS Example

\`\`\`html
<!-- This is an HTML example -->
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Notedown Demo</title>
    <style>
        .container {
            max-width: 800px;
            margin: 0 auto;
            font-family: Arial, sans-serif;
        }
        .highlight {
            background-color: #f8f9fa;
            border-radius: 4px;
            padding: 20px;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Notedown with Syntax Highlighting</h1>
        <div class="highlight">
            <p>This demonstrates HTML syntax highlighting</p>
        </div>
    </div>
</body>
</html>
\`\`\`

## SQL Example

\`\`\`sql
-- This is an SQL example
CREATE TABLE users (
    id INT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO users (id, username, email) VALUES
(1, 'johndoe', 'john@example.com'),
(2, 'janedoe', 'jane@example.com');

SELECT u.username, COUNT(p.id) as post_count
FROM users u
LEFT JOIN posts p ON u.id = p.user_id
GROUP BY u.id
ORDER BY post_count DESC;
\`\`\`

## Tables with Formatting

| Language   | **Features**  | *Popularity* |
|------------|---------------|--------------|
| JavaScript | Dynamic, OOP  | High         |
| Python     | \`Easy syntax\` | Very High    |
| SQL        | Data queries  | [SQL](https://www.sql.org) |

## Using Meta Variables

Document: @{title} created by @{author}</textarea>
        <button id="render-button">Render HTML</button>
      </div>
      
      <div class="output-section">
        <h2>HTML Output</h2>
        <div id="output-container" class="output-container">
          <p><em>Click "Render HTML" to see the output here...</em></p>
        </div>
      </div>
    </div>
  </div>
`;

// Define the render function
async function renderNotedown() {
  const input =
    document.querySelector<HTMLTextAreaElement>("#notedown-input")!.value;
  const outputContainer =
    document.querySelector<HTMLDivElement>("#output-container")!;

  try {
    // Clear previous output
    outputContainer.innerHTML = "";

    // Parse notedown
    const parsedData = parseNotedown(input);
    console.log("Parsed data:", parsedData);

    // Find code blocks for syntax highlighting
    const codeBlocks = parsedData.content.filter(
      (item: NotedownContentItem) => item.type === "code"
    );

    // Preload languages for code blocks
    const languages = codeBlocks
      .map((block: any) => block.lang)
      .filter((lang: string) => lang && lang.trim().length > 0);

    console.log(
      `Found ${codeBlocks.length} code blocks with languages:`,
      languages
    );

    // Preload required languages in parallel
    const uniqueLanguages = [...new Set(languages)];
    await Promise.all(
      uniqueLanguages.map((lang) => highlighterLoader.loadLanguage(lang))
    );

    // Create HTML renderer
    const renderer = new NotedownRenderer(document);

    // Build HTML with styles
    const htmlElement = renderer.renderWithStyles(parsedData);

    // Apply syntax highlighting
    await NotedownHighlighter.highlight(htmlElement, true);

    // Add to output container
    outputContainer.appendChild(htmlElement);

    // Typeset MathJax if available
    if ((window as any).MathJax && (window as any).MathJax.typeset) {
      setTimeout(() => {
        (window as any).MathJax.typeset();
      }, 100);
    }
  } catch (error) {
    console.error("Error rendering notedown:", error);
    outputContainer.innerHTML = `<div class="error">
      <strong>Error:</strong> ${(error as Error).message}
      <br><br>
      Check the console for more details.
    </div>`;
  }
}

// Add event listener to the button
document
  .querySelector<HTMLButtonElement>("#render-button")!
  .addEventListener("click", () => {
    renderNotedown().catch((err) => {
      console.error("Error during rendering:", err);
    });
  });

// Render the initial example
renderNotedown().catch((err) => {
  console.error("Error during initial rendering:", err);
});
