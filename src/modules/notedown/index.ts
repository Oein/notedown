// Notedown module - Main exports
export { parseNotedown } from "./parser";
export { NotedownRenderer } from "./renderer";
export * from "./types";

// Import for internal use
import { parseNotedown } from "./parser";
import { NotedownRenderer } from "./renderer";

// Convenience function to parse and render notedown in one step
export function renderNotedown(
  ndText: string,
  document?: Document
): HTMLElement {
  const parsedData = parseNotedown(ndText);
  const renderer = new NotedownRenderer(document);
  return renderer.renderWithStyles(parsedData);
}
