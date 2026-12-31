import { useEffect, useRef, useState } from 'react'
import { articles, pageMeta, programs } from './content'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { RoutedPage } from './pages/RoutedPage'
import { brand } from './lib/primitives'

function currentLocation() {
  return window.location.hash.replace(/^#\/?/, '')
}

export default function App() {
  const [location, setLocation] = useState(currentLocation)
  const main = useRef<HTMLElement>(null)
  const changed = useRef(false)
  const route = location.split('?')[0].replace(/\/$/, '') || 'home'
  useEffect(() => {
    const update = () => { changed.current = true; setLocation(currentLocation()) }
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  useEffect(() => {
    const title = (Object.hasOwn(pageMeta, route) ? pageMeta[route][1] : null) || programs.find(p => p.id === route)?.title || articles.find(a => `news/${a.id}` === route)?.title
    document.title = `${title || (route === 'home' ? 'Home' : 'Page not found')} | ${brand}`
    if (changed.current) {
      window.scrollTo(0, 0)
      main.current?.focus({ preventScroll: true })
      changed.current = false
    }
  }, [location, route])
  return <div className="flex min-h-screen flex-col"><div aria-hidden="true" className="scroll-progress" /><Header route={route} /><main id="main" ref={main} tabIndex={-1} className="flex-1 outline-none"><RoutedPage key={location} route={route} /></main><Footer /></div>
}
