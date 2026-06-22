import './index.css'
import {Link} from 'react-router-dom'
import {MdPlaylistPlay} from 'react-icons/md'
import {HiOutlineSearch} from 'react-icons/hi'
import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {FiX} from 'react-icons/fi'
import PopularMovieItems from '../PopularMovieItems'
import Footer from '../Footer'

const apiStatus = {
  loading: 'LOADING',
  success: 'SUCCESS',
  failure: 'FAILURE',
}
class Search extends Component {
  state = {
    movies: [],
    status: apiStatus.loading,
    searchInput: '',
    showMenu: false,
  }

  componentDidMount() {
    this.getPopularMovies()
  }

  toggleMenu = () => {
    this.setState(prev => ({showMenu: !prev.showMenu}))
  }

  closeMenu = () => {
    this.setState({showMenu: false})
  }

  onChangeSearchInput = e => {
    this.setState({searchInput: e.target.value})
  }

  getPopularMovies = async () => {
    const {searchInput} = this.state
    this.setState({status: apiStatus.loading})
    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/movies-app/movies-search?search=${searchInput}`

    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch(url, options)

    if (response.ok) {
      const data = await response.json()
      const updatedMovies = data.results.map(movie => ({
        id: movie.id,
        title: movie.title,
        posterPath: movie.poster_path,
      }))

      this.setState({
        movies: updatedMovies,
        status: apiStatus.success,
      })
    } else {
      this.setState({status: apiStatus.failure})
    }
  }

  renderLoader = () => (
    <div className="loader_popular" data-testid="loader">
      <Loader type="TailSpin" color="#D81F26" height={50} width={50} />
    </div>
  )

  renderFailure = () => (
    <div className="failure_popular">
      <img
        alt="failure view"
        src="data:image/png;base64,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"
        className="empty_search_image"
      />

      <p>Something went wrong. Please try again</p>
      <button onClick={this.getPopularMovies}>Try Again</button>
    </div>
  )

  renderSuccess = () => {
    const {movies, searchInput} = this.state
    if (movies.length === 0) {
      return (
        <div className="search_image_empty_container">
          <img
            src="data:image/png;base64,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"
            alt="no movies"
            className="empty_search_image"
          />
          Your search for {searchInput} did not find any matches
        </div>
      )
    }
    return (
      <>
        <ul className="movies-list">
          {movies.map(movie => (
            <PopularMovieItems key={movie.id} movie={movie} />
          ))}
        </ul>
        <Footer />
      </>
    )
  }

  render() {
    const {status, searchInput, showMenu} = this.state

    return (
      <>
        {/* Mobile Header */}
        <nav className="header-mobile">
          <Link to="/" className="color HeaderLink">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcuOOGZLwGvQXJEjJzMXv1NzdNgZZTN3_Y4g&s"
              className="movieImageLogo"
              alt="website logo"
            />
          </Link>
          <div className="search_container_unique">
            <input
              type="search"
              value={searchInput}
              onChange={this.onChangeSearchInput}
              placeholder="Search movies"
              className="search-input"
            />
            <button
              className="searchButton"
              data-testid="searchButton"
              onClick={this.getPopularMovies}
            >
              <HiOutlineSearch size="16" />
            </button>
          </div>

          <ul className="header_small_unorderList">
            <li>
              <button className="searchButton" onClick={this.toggleMenu}>
                <MdPlaylistPlay size="22" />
              </button>
            </li>
          </ul>

          <ul className="header_max_width">
            <li className="left-section">
              <Link to="/" className="nav-link">
                Home
              </Link>
              <Link to="/popular" className="nav-link">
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
          <ul className="header-mobile showMenu_unorderList">
            <li className="menu-content">
              <Link to="/" className="nav-link">
                Home
              </Link>
              <Link to="/popular" className="nav-link">
                Popular
              </Link>
              <Link to="/account" className="nav-link">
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
        {/* Desktop Header */}

        <div className="popular-container">
          {status === apiStatus.loading && this.renderLoader()}
          {status === apiStatus.failure && this.renderFailure()}
          {status === apiStatus.success && this.renderSuccess()}
        </div>
      </>
    )
  }
}

export default Search
