import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from './dialog'
import { EmptyState } from './empty-state'

describe('DialogContent', () => {
  it('labels the close button with the closeLabel prop, "Close" by default', () => {
    const { rerender } = render(
      <Dialog open>
        <DialogContent>
          <DialogTitle>t</DialogTitle>
          <DialogDescription>d</DialogDescription>
        </DialogContent>
      </Dialog>,
    )
    expect(screen.getByText('Close')).toBeInTheDocument()
    rerender(
      <Dialog open>
        <DialogContent closeLabel="Schliessen">
          <DialogTitle>t</DialogTitle>
          <DialogDescription>d</DialogDescription>
        </DialogContent>
      </Dialog>,
    )
    expect(screen.getByText('Schliessen')).toBeInTheDocument()
  })
})

describe('EmptyState', () => {
  it('renders title, description and action', () => {
    render(<EmptyState title="Nothing here" description="Add one" action={<button>Add</button>} />)
    expect(screen.getByText('Nothing here')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Add' })).toBeInTheDocument()
  })
})
