/**
 * Every search-bar variant takes these props: the inline search field that sits in a top bar,
 * a page header, a filter row or a table head. (The ⌘K dialog is a command palette.)
 * The field works on its own, or controlled when you pass `value` and `onChange`.
 */
export type SearchBarProps = {
  placeholder: string
  /** The field's text, for a controlled field. Leave out and the field keeps its own. */
  value?: string
  /** Starting text for a field that keeps its own. */
  defaultValue?: string
  /** Called on every keystroke with the new text. */
  onChange?: (value: string) => void
  /** Called with the text when Enter is pressed. */
  onSubmit?: (value: string) => void
  /** A key hint drawn inside the field, e.g. "⌘K", for variants that draw one. Wiring the key is up to the app. */
  shortcut?: string
  /** The accessible name. Defaults to the placeholder. */
  label?: string
}

export const sample: SearchBarProps = {
  placeholder: "Search numbers, calls, people",
  shortcut: "⌘K",
  label: "Search",
}
