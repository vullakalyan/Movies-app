import {Link} from 'react-router-dom'
import './index.css'
import {MdPlaylistPlay} from 'react-icons/md'
import {HiOutlineSearch} from 'react-icons/hi'
import {FiX} from 'react-icons/fi'
import {Component} from 'react'

class Header extends Component {
  state = {showMenu: false}

  toggleMenu = () => {
    this.setState(prev => ({showMenu: !prev.showMenu}))
  }

  closeMenu = () => {
    this.setState({showMenu: false})
  }

  render() {
    const {showMenu} = this.state
    const {
      opacity,
      fontWeightHome,
      fontWeightPopular,
      fontWeightAccount,
    } = this.props
    const isOpacity = opacity ? 'opacity' : ''
    const fontWeightValueHome = fontWeightHome ? 'font_weight' : ''
    const fontWeightValuePopular = fontWeightPopular ? 'font_weight' : ''
    const fontWeightAccountValue = fontWeightAccount ? 'font_weight' : ''
    return (
      <>
        <nav className={`header-mobile ${isOpacity}`}>
          <Link to="/" className="color HeaderLink">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcuOOGZLwGvQXJEjJzMXv1NzdNgZZTN3_Y4g&s"
              className="movieImageLogo"
              alt="website logo"
            />
          </Link>
          <Link to="/search" className="HeaderLink">
            <button type="button" className="searchButton">
              <HiOutlineSearch size="22" data-testid="searchButton" />
            </button>
          </Link>

          <ul className="header_small_unorderList">
            <li>
              <button className="searchButton" onClick={this.toggleMenu}>
                <MdPlaylistPlay size="22" />
              </button>
            </li>
          </ul>

          <ul className="header_max_width">
            <li className="left-section">
              <Link to="/" className={`${fontWeightValueHome} nav-link`}>
                Home
              </Link>
              <Link
                to="/popular"
                className={`${fontWeightValuePopular}  nav-link`}
              >
                Popular
              </Link>
            </li>
            <li className="right-section">
              <Link to="/account">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/profile-img.png"
                  alt="profile"
                  className="profile"
                />
              </Link>
            </li>
          </ul>
        </nav>
        {showMenu && (
          <ul className={`header-mobile ${isOpacity} showMenu_unorderList`}>
            <li className="menu-content">
              <Link to="/" className={`${fontWeightValueHome} nav-link`}>
                Home
              </Link>
              <Link
                to="/popular"
                className={`${fontWeightValuePopular} nav-link`}
              >
                Popular
              </Link>
              <Link
                to="/account"
                className={`${fontWeightAccountValue} nav-link`}
              >
                Account
              </Link>
            </li>

            <li>
              <button className="close-btn" onClick={this.closeMenu}>
                <FiX size="22" />
              </button>
            </li>
          </ul>
        )}
      </>
    )
  }
}

export default Header
