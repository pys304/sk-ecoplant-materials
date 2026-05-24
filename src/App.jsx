import Header from './components/Header'
import Hero from './components/Hero'
import Subsidiaries from './components/Subsidiaries'
import Business from './components/Business'
import News from './components/News'
import Sustainability from './components/Sustainability'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Header activeKey="business" />
      <Hero />
      <Subsidiaries />
      <Business />
      <News />
      <Sustainability />
      <Footer />
    </>
  )
}
