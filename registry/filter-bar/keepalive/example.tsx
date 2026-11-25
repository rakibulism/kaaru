"use client"

import { useState } from "react"

import { sample } from "../_contract"
import { FilterBar } from "./component"

export default function Example() {
  const [values, setValues] = useState(sample.values)
  return (
    <FilterBar
      searchPlaceholder={sample.searchPlaceholder}
      filters={sample.filters}
      values={values}
      onChange={setValues}
      resultCount={sample.resultCount}
    />
  )
}
