import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import { BackToTop, ScrollProgress } from './chrome'

export default function Layout() {
  const { pathname } = useLocation()
  const lastPath = useRef(pathname)

  useEffect(() => {
    if (lastPath.current !== pathname) {
      lastPath.current = pathname
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    }
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <ScrollProgress />
      <Header />
      <main id="main-content" className="flex-1 pt-[84px]">
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}
