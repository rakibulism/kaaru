/**
 * Every pagination variant takes these props: the page shown, how many pages there are, and a callback.
 * Each variant works uncontrolled (it keeps its own page, starting at `page`) and controlled (it follows
 * `page` whenever it changes). It shows the first and last page, the current one with `siblings` on each
 * side, and an ellipsis for the pages it skips. On phones it folds to previous · "Page 3 of 52" · next.
 */
export type PaginationProps = {
  /** The current page, counted from 1. */
  page: number
  pageCount: number
  onPageChange?: (page: number) => void
  /** Pages shown on each side of the current one. Defaults to 1. */
  siblings?: number
  /** The nav's accessible name. Defaults to "Pagination". */
  label?: string
  /** Optional text that says what the page holds, e.g. "51–75 of 1,284 calls". */
  summary?: string
}

export const sample = {
  page: 3,
  pageCount: 52,
  siblings: 1,
  label: "Call log pages",
  summary: "51–75 of 1,284 calls",
} satisfies PaginationProps
