## Code Highlighting

Notedown provides powerful code syntax highlighting using highlight.js. The system supports over 190 programming languages and offers various integration options.

### Basic Usage

Simply use the standard code block syntax with a language identifier:

````markdown
```javascript
function hello() {
  console.log("Hello, world!");
}
```
````

````

### Dynamic Language Loading

The highlight.js integration uses dynamic loading to efficiently load only the language definitions that are needed:

1. Core languages (JavaScript, TypeScript, HTML, CSS, XML, and Markdown) are pre-loaded
2. Additional languages are loaded on-demand when encountered in code blocks
3. Languages are cached for optimal performance

### Customizing Highlight.js

You can customize the highlighting behavior:

```typescript
// Use the highlighter directly
import { highlighterLoader } from "notedown";

// Preload specific languages
await highlighterLoader.loadLanguage("python");
await highlighterLoader.loadLanguage("sql");

// Check if a language is loaded
const isLoaded = highlighterLoader.isLanguageLoaded("python"); // true

// Get all loaded languages
const loadedLangs = highlighterLoader.getLoadedLanguages();
// ["javascript", "typescript", "html", "css", "xml", "markdown", "python", "sql"]

// Manually highlight code
const highlightedCode = await highlighterLoader.highlight(codeString, "javascript");
````

### Styling

The package includes a default theme based on the One Dark theme. To use it, import the CSS file:

```typescript
import "notedown/highlight-theme.css";
```

You can also create your own theme by writing CSS for the highlight.js classes.
