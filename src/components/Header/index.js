import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'

import './index.css'

const Header = props => {
  const {history} = props
  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    history.replace('/login')
  }
  return (
    <nav className="nav-header">
      <div className="nav-content">
        <Link className="website-title-link" to="/">
          <h1 className="header-text">Daily Mood Tracker</h1>
        </Link>
        <div className="header-links">
          <Link className="link" to="/">
            Home
          </Link>
          <Link className="link" to="/charts">
            Charts
          </Link>
          <button
            type="button"
            className="logout-button"
            onClick={onClickLogout}
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  )
}

export default withRouter(Header)
