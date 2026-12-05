import { Link } from 'react-router-dom'
import ProductGrid from '../component/ProductGrid.jsx'
import { products } from '../data/products.js'

const content = {
  women: { label: 'FASHION NOVA', title: "'Tis the season", offer: 'Up to 80% off sitewide', imageHint: 'Add public/images/banners/women-home.jpg', links: [['new-in', 'New In'], ['clothing', 'Clothing'], ['dresses', 'Dresses'], ['sale', 'Sale']] },
  kids: { label: 'NOVA Kids', title: 'Big style for little icons', offer: 'Up to 80% off sitewide', imageHint: 'Add public/images/banners/kids-home.jpg', links: [['new-in', 'New In'], ['clothing', 'Clothing'], ['girls', 'Girls'], ['boys', 'Boys']] },
}

export default function DepartmentHome({ department, onAddToCart }) {
  const details = content[department]
  const featured = products.filter((product) => product.department === department).slice(0, 4)
  return <main className={`department-home ${department}-home`}><section className="department-hero"><div className="department-hero-copy"><p>{details.title}</p><h1>{details.offer}</h1><Link className="hero-link" to={`/${department}/sale`}>Shop now</Link></div><div className="department-hero-placeholder"><span>{details.imageHint}</span></div></section><div className="department-links">{details.links.map(([path, label]) => <Link key={path} to={`/${department}/${path}`}>{label}</Link>)}</div><section className="home-product-section"><div className="section-heading"><div><p className="eyebrow">{department === 'women' ? 'JUST IN' : 'NOVA KIDS'}</p><h2>Shop the latest</h2></div><Link to={`/${department}/new-in`}>View all</Link></div><ProductGrid products={featured} onAddToCart={onAddToCart} /></section></main>
}
