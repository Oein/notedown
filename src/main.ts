import "./style.css";
import { parseNotedown, NotedownRenderer } from "./modules/notedown";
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

##> Click to expand this collapsible section
This content is hidden by default and can be expanded by clicking the summary above.

You can put any content here including **formatted text** and |f#blue,colored text|.
\\##>

#> Level 1 Collapsible
This is a level 1 collapse section.
\\#>

###> Level 3 Collapsible  
This is a level 3 collapse section.
\\###>

|> Simple Collapsible Block
This is a simple collapsible block without size.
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

    // Log specific collapse blocks for debugging
    const collapseBlocks = parsedData.content.filter(
      (item: NotedownContentItem) => item.type === "collapse"
    );
    console.log("Collapse blocks found:", collapseBlocks.length);
    collapseBlocks.forEach((block: any, index: number) => {
      console.log(`Collapse Block ${index + 1}:`, {
        size: block.size,
        text: block.text,
        hasContent: !!block.content,
        contentLength: block.content?.length,
      });
    });

    // Create HTML renderer
    const renderer = new NotedownRenderer(document);

    // Build HTML with styles
    const htmlElement = renderer.renderWithStyles(parsedData);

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
  .addEventListener("click", renderNotedown);

// Render the initial example
renderNotedown();
