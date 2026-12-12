import { Link } from 'react-router-dom'
import Owl from '../components/Owl'
import { themeById, themeStyle } from '../lib/themes'

export default function NotFound() {
  return (
    <div className="app-shell" style={themeStyle(themeById('midnight'))}>
      <main className="mx-auto flex min-h-dvh max-w-xl flex-col items-center justify-center px-5 text-center">
        <Owl pose="sleepy" className="w-32" title="A sleepy owl" />
        <h1 className="title mt-6 text-3xl">Nothing here but stars</h1>
        <p className="hint mt-2">The owl checked twice. This page does not exist.</p>
        <Link to="/" className="btn btn-primary mt-6">
          Write a letter
        </Link>
      </main>
    </div>
  )
}
