import "./style.css";
import { parseNotedown, NotedownRenderer } from "./modules/notedown";

// Set up the HTML structure
document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
  <div class="notedown-demo">
    <h1>Notedown HTML Builder Demo</h1>
    <p>Enter notedown syntax on the left and see the rendered HTML output on the right.</p>
    
    <div class="demo-container">
      <div class="input-section">
        <h2>Notedown Input</h2>
        <textarea id="notedown-input" placeholder="Enter your notedown content here...">\\meta title=Sample Document
\\meta author=Test User

# Welcome to Notedown

~# This is a description of our notedown parser

This paragraph contains **bold text**, *italic text*, __underlined text__, ~~crossed text~~, and |f#red,red colored text|.

Here's some \`inline code\` and a |b#yellow,highlighted background|.

## Code Block

\`\`\`javascript
function greet(name) {
    console.log(\`Hello, \${name}!\`);
}

greet('Notedown');
\`\`\`

## Collapsible Section

|> Click to expand this section
This content is hidden by default and can be expanded by clicking the summary above.

You can put any content here including **formatted text** and |f#blue,colored text|.
\\|>

## Links and Meta

Check out this link: [GitHub](https://github.com)

This uses a meta variable: @{title} by @{author}

## Images

![Sample Image](https://via.placeholder.com/300x200/0969da/white?text=Notedown+Demo)</textarea>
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

// Load highlight.js if needed (can be commented out to see basic styling)
let hljs: any = null;
try {
  // This is a placeholder for how you would import highlight.js in your project
  // In a real app, you would import it via npm or CDN
  // import hljs from 'highlight.js';
  // or
  // const hljs = window.hljs; // If loaded via CDN

  // For this demo, we'll leave it as null to show the built-in styling
  hljs = null;
} catch (e) {
  console.log("Highlight.js not available, using basic highlighting");
}

// Define the render function
function renderNotedown() {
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

    // Create HTML renderer
    const renderer = new NotedownRenderer(document);

    // Build HTML with styles
    const htmlElement = renderer.renderWithStyles(parsedData);

    // Apply syntax highlighting to the rendered HTML
    // You can import the NotedownHighlighter class to do this
    import("./modules/notedown/highlighter")
      .then(({ NotedownHighlighter }) => {
        NotedownHighlighter.highlight(htmlElement, hljs);
      })
      .catch((err) => {
        console.error("Error loading highlighter:", err);
      });

    // Add to output container
    outputContainer.appendChild(htmlElement);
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
  .addEventListener("click", renderNotedown);

// Render the initial example
renderNotedown();
