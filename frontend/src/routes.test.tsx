import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { describe, expect, it } from 'vitest'
import { getSavedLanguage } from './i18n/languages'
import { routes } from './routes'

function renderAt(path: string) {
  render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />)
}

describe('routes', () => {
  it.each([
    ['/', 'From farm to market, your companion'],
    ['/crop-doctor', 'Crop Doctor'],
    ['/prices', 'Prices'],
    ['/market', 'Market'],
    ['/no-such-page', 'Page not found'],
  ])('shows the right page at %s', async (path, heading) => {
    renderAt(path)

    expect(await screen.findByRole('heading', { level: 1, name: heading })).toBeInTheDocument()
  })

  it('moves to another page from the menu', async () => {
    renderAt('/')

    await userEvent.click(screen.getByRole('link', { name: 'Market' }))

    expect(await screen.findByRole('heading', { level: 1, name: 'Market' })).toBeInTheDocument()
  })
})

describe('language switcher', () => {
  it('translates the page and remembers the choice', async () => {
    renderAt('/market')

    await userEvent.click(screen.getByRole('button', { name: 'मराठी' }))

    expect(await screen.findByRole('heading', { level: 1, name: 'बाजार' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'मराठी' })).toHaveAttribute('aria-pressed', 'true')
    expect(document.documentElement.lang).toBe('mr')
    expect(getSavedLanguage()).toBe('mr')
  })
})

describe('home page', () => {
  it('shows English under Hindi, and Hindi under English', async () => {
    renderAt('/')
    const hindi = 'खेती से बाज़ार तक, आपका साथी'
    expect(screen.getByText(hindi)).toHaveAttribute('lang', 'hi')

    await userEvent.click(screen.getByRole('button', { name: 'हिंदी' }))

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(hindi)
    expect(screen.getByText('From farm to market, your companion')).toHaveAttribute('lang', 'en')
  })

  it('labels all sample data as sample', () => {
    renderAt('/')

    expect(screen.getByText('Sample prices')).toBeInTheDocument()
    expect(screen.getByText('Sample listings')).toBeInTheDocument()
  })

  it('pauses the price ticker', async () => {
    renderAt('/')

    await userEvent.click(screen.getByRole('button', { name: 'Pause prices' }))

    expect(screen.getByRole('button', { name: 'Move prices' })).toBeInTheDocument()
  })

  it('says voice input is coming soon when the mic is tapped', async () => {
    renderAt('/')
    expect(screen.queryByText('Coming soon')).not.toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Ask by voice' }))

    expect(screen.getByText('Coming soon')).toBeInTheDocument()
  })
})
