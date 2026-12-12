import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Compose from './pages/Compose'
import NotFound from './pages/NotFound'
import ViewNote from './pages/ViewNote'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Compose />} />
        <Route path="/m/:id" element={<ViewNote />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}
