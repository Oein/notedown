# Notedown

> An extended Markdown parser and renderer with enhanced syntax support

Notedown is a powerful, TypeScript-based Markdown extension that adds advanced formatting capabilities while maintaining compatibility with standard Markdown. It features a complete parser, HTML renderer, and interactive web demo.

## ✨ Features

### 📝 **Enhanced Syntax Support**

- **Standard Formatting**: Bold, italic, underline, strikethrough, inline code
- **Advanced Colors**: Foreground/background color formatting with hex values
- **Smart Links**: Full URL support with proper href rendering
- **Collapsible Sections**: Multi-level collapsible blocks with size indicators
- **Meta Variables**: Document-level variables with reference system
- **Code Blocks**: Syntax-highlighted code blocks with language support
- **Images**: Inline image embedding with alt text support
- **Nested Formatting**: Complex combinations of formatting types
- **Syntax Highlighting**: Beautiful code highlighting with language detection

### 🔧 **Developer Experience**

- **Full TypeScript Support**: Complete type definitions for all APIs
- **Modular Architecture**: Separate parser, renderer, and type modules
- **Comprehensive Testing**: 86+ tests with 382 assertions covering all features
- **Browser Compatible**: Works in all modern browsers
- **Fast Runtime**: Built with Bun for optimal performance

## 🚀 Quick Start

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd notedown-app

# Install dependencies
bun install
```

### Development

```bash
# Start development server
bun run dev

# Build for production
bun run build

# Run tests
bun test

# Preview production build
bun run preview
```

## 📚 Syntax Guide

### Basic Formatting

```notedown
**Bold text** *Italic text* __Underlined text__ ~~Strikethrough text~~

\`Inline code\` with syntax highlighting
```

### Colors

```notedown
|f#red,Red text with red foreground|
|b#yellow,Text with yellow background|
|f#blue,b#lightgray,Blue text on light gray background|
```

### Links and Images

```notedown
[Link text](https://example.com)
![Alt text](https://example.com/image.png)
```

### Collapsible Sections

```notedown
##> Click to expand this section
Content inside the collapsible section.
Content can include **formatting** and other elements.
\\##>

#> Level 1 collapse
Simple collapse content
\\#>

|> Basic collapse (no size)
Basic collapsible content
\\|>
```

### Meta Variables

```notedown
\\meta title=My Document
\\meta author=John Doe

# @{title}
Written by @{author}
```

### Code Blocks

```notedown
\`\`\`javascript
function greet(name) {
    console.log(\`Hello, \${name}!\`);
}
\`\`\`
```

### Complex Combinations

```notedown
**Bold with *italic and __underlined |f#red,colored text|__ inside* formatting**

Check out [**bold link**](https://example.com) with formatting!

##> **Formatted** collapse title with |f#blue,colored text|
Content with multiple **formatting** types and [links](https://example.com).
\\##>
```

## 🏗️ API Reference

### Parser

```typescript
import { parseNotedown } from "./modules/notedown";

const result = parseNotedown(notedownText);
// Returns: NotedownDocument
```

### Renderer

```typescript
import { NotedownRenderer } from "./modules/notedown";

const renderer = new NotedownRenderer(document);
const htmlElement = renderer.renderWithStyles(parsedData);
```

### Convenience Function

```typescript
import { renderNotedown } from "./modules/notedown";

const htmlElement = renderNotedown(notedownText, document);
```

## 📁 Project Structure

```
notedown-app/
├── src/
│   ├── main.ts                 # Demo application
│   ├── style.css              # Demo styles
│   └── modules/
│       └── notedown/
│           ├── index.ts       # Main exports
│           ├── parser.ts      # Notedown parser
│           ├── renderer.ts    # HTML renderer
│           └── types.ts       # TypeScript definitions
├── test/                      # Comprehensive test suite
├── dist/                      # Production build output
└── public/                    # Static assets
```

## 🧪 Testing

The project includes comprehensive test coverage:

```bash
# Run all tests
bun test

# Run specific test files
bun test test/links.test.ts
bun test test/multiple-formatting.test.ts
```

### Test Coverage

- **86 Tests** across 7 test files
- **382 Assertions** covering all functionality
- **100% Feature Coverage** including edge cases
- **Complex Scenarios** with nested formatting
- **Error Handling** for malformed syntax

## 🔧 TypeScript Support

Full TypeScript support with comprehensive type definitions:

```typescript
import type {
  NotedownDocument,
  NotedownContentItem,
  NotedownInlineContent,
  NotedownMeta,
} from "./modules/notedown";
```

All public APIs are fully typed for excellent developer experience.

## 🎯 Use Cases

- **Documentation Sites**: Enhanced markdown with collapsible sections
- **Technical Writing**: Code blocks with syntax highlighting
- **Interactive Tutorials**: Collapsible explanations and examples
- **Rich Text Editors**: Advanced formatting capabilities
- **Content Management**: Variable-based content templating

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes with tests
4. Run the test suite: `bun test`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🚀 Built With

- **[Bun](https://bun.com)** - Fast JavaScript runtime and package manager
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe JavaScript
- **[Vite](https://vitejs.dev/)** - Fast build tool
- **[JSDOM](https://github.com/jsdom/jsdom)** - DOM implementation for testing

## Syntax Highlighting

Notedown includes built-in syntax highlighting for code blocks. To use syntax highlighting in your application:

```typescript
import { parseNotedown, NotedownRenderer, NotedownHighlighter } from "notedown";

// Parse the Notedown content
const parsedData = parseNotedown(notedownText);

// Create a renderer and render with styles
const renderer = new NotedownRenderer(document);
const htmlElement = renderer.renderWithStyles(parsedData);

// Apply syntax highlighting
NotedownHighlighter.highlight(htmlElement);
```

### Using with Highlight.js

For enhanced syntax highlighting, you can integrate with highlight.js:

```typescript
import { parseNotedown, NotedownRenderer, NotedownHighlighter } from "notedown";
import hljs from "highlight.js";
import "highlight.js/styles/github.css"; // Import any highlight.js theme

// Parse and render
const parsedData = parseNotedown(notedownText);
const renderer = new NotedownRenderer(document);
const htmlElement = renderer.renderWithStyles(parsedData);

// Apply highlighting using highlight.js
NotedownHighlighter.highlight(htmlElement, hljs);
```

The highlighter supports:

- Automatic language detection
- Custom language specification: `javascript, `python, etc.
- Fallback to basic highlighting when highlight.js is not available
- Language display in code blocks
- Light and dark theme compatibility

---

**Notedown** - Markdown, but better. 🚀
