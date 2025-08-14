import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import '@testing-library/jest-dom'
import React from 'react'
import App from '../src/App.jsx'

describe('App', () => {
  it('renders heading', () => {
    const { getByText } = render(<App />)
    expect(getByText(/Simple CI\/CD Todo/i)).toBeInTheDocument()
  })
})
