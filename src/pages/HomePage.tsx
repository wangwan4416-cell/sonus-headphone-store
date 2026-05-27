import HeroBanner from '../components/home/HeroBanner'
import BrandStory from '../components/home/BrandStory'
import FeaturedProducts from '../components/home/FeaturedProducts'
import TechHighlight from '../components/home/TechHighlight'
import Testimonials from '../components/home/Testimonials'

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <BrandStory />
      <FeaturedProducts />
      <TechHighlight />
      <Testimonials />
    </>
  )
}
