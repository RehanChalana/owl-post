import { Link } from 'react-router-dom'
import { CornerFlourish } from '../components/Ornaments'
import Owl from '../components/Owl'
import { themeById, themeStyle } from '../lib/themes'

export default function NotFound() {
  return (
    <div className="app-shell" style={themeStyle(themeById('midnight'))}>
      <div className="ambient-motes" aria-hidden="true">
        <span className="mote mote-1" />
        <span className="mote mote-2" />
        <span className="mote mote-3" />
      </div>

      <main className="mx-auto flex min-h-dvh max-w-xl flex-col items-center justify-center px-5 text-center">
        <div className="panel panel-ornate p-8 sm:p-10">
          <CornerFlourish position="tl" className="panel-corner is-tl" />
          <CornerFlourish position="tr" className="panel-corner is-tr" />
          <Owl pose="sleepy" className="mx-auto w-32" title="Bramble, a sleepy owl" />
          <h1 className="title mt-5 text-3xl">Nothing here but starlight</h1>
          <p className="hint mt-2">
            Bramble checked every perch in the Owlery. This page does not exist.
          </p>
          <Link to="/" className="btn btn-primary mt-6">
            Return to the Owlery
          </Link>
        </div>
      </main>
    </div>
  )
}
