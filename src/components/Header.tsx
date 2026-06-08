import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <header style={{ display: 'flex', gap: '1rem', padding: '1rem', background: '#f0f0f0' }}>
      <Link to="/">خانه</Link>
      <Link to="/about">درباره</Link>
      <Link to="/contact">تماس</Link>
    </header>
  )
}
export default Header