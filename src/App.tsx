import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import AmbientSky from './components/AmbientSky/AmbientSky'
import RoadDivider from './components/road-scene/RoadDivider'
import PageTransition from './components/PageTransition'

const Home = lazy(() => import('./pages/Home/Home'))
const RoutesPage = lazy(() => import('./pages/Routes/RoutesPage'))
const Fleet = lazy(() => import('./pages/Fleet/Fleet'))
const SearchResults = lazy(() => import('./pages/SearchResults/SearchResults'))
const Offers = lazy(() => import('./pages/Offers/Offers'))
const About = lazy(() => import('./pages/About/About'))
const Contact = lazy(() => import('./pages/Contact/Contact'))
const NotFound = lazy(() => import('./pages/NotFound/NotFound'))

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])
  return null
}

function RouteFallback() {
  return <div className="route-fallback" aria-hidden="true" />
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <AmbientSky />
      <Header />
      <PageTransition>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/routes" element={<RoutesPage />} />
            <Route path="/fleet" element={<Fleet />} />
            <Route path="/search" element={<SearchResults />} />
            <Route path="/offers" element={<Offers />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </PageTransition>
      <RoadDivider />
      <Footer />
    </>
  )
}
