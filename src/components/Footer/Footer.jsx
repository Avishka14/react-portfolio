import './Footer.css'

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-inner">
        <span className="footer-text">Made by</span>
        <span className="footer-name">Avishka Chamod</span>
        <span className="footer-text">© {year} · Built with</span>

        <span className="footer-tech">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="#61DAFB" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="2.5"/>
            <ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="#61DAFB" strokeWidth="1.5"/>
            <ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(60 12 12)"/>
            <ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(120 12 12)"/>
          </svg>
          <span style={{ color: '#61DAFB' }}>React.js</span>
        </span>
      </div>
    </footer>
  )
}

export default Footer