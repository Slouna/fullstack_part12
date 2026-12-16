import { render, screen } from '@testing-library/react'
import { test, expect, vi } from 'vitest'
import '@testing-library/jest-dom/vitest'
import {Todo} from './Todo'

test('renders todo text', () => {
  const todo = {
    text: 'Make a simple test',
    done: false
  }
  const completeTodo = vi.fn()
  const deleteTodo = vi.fn()
  render(<Todo todo={todo} completeTodo={completeTodo} deleteTodo={deleteTodo} />)

  expect(screen.getByText('Make a simple test')).toBeInTheDocument()
})