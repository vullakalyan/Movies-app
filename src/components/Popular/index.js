import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import Header from '../Header'
import PopularMovieItems from '../PopularMovieItems'
import Footer from '../Footer'
import './index.css'

const apiStatus = {
  loading: 'LOADING',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class Popular extends Component {
  state = {
    movies: [],
    status: apiStatus.loading,
  }

  componentDidMount() {
    this.getPopularMovies()
  }

  getPopularMovies = async () => {
    this.setState({status: apiStatus.loading})
    const jwtToken = Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/movies-app/popular-movies'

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
        src="data:image/png;base64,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"
        className="empty_search_image"
        alt="failure view"
      />
      <p>Something went wrong. Please try again</p>
      <button onClick={this.getPopularMovies}>Try Again</button>
    </div>
  )

  renderSuccess = () => {
    const {movies} = this.state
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
    const {status} = this.state

    return (
      <>
        <Header fontWeightPopular />
        <div className="popular-container">
          {status === apiStatus.loading && this.renderLoader()}
          {status === apiStatus.failure && this.renderFailure()}
          {status === apiStatus.success && this.renderSuccess()}
        </div>
      </>
    )
  }
}

export default Popular
