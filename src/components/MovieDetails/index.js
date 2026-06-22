import {Component} from 'react'
import {format} from 'date-fns'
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

class MovieItemDetails extends Component {
  state = {
    movieDetails: {},
    similarMovies: [],
    status: apiStatus.loading,
  }

  componentDidMount() {
    this.getMovieDetails()
  }

  getMovieDetails = async () => {
    this.setState({status: apiStatus.loading})

    const jwtToken = Cookies.get('jwt_token')
    const {match} = this.props
    const {id} = match.params

    const url = `https://apis.ccbp.in/movies-app/movies/${id}`

    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch(url, options)

    if (response.ok) {
      const data = await response.json()
      const movie = data.movie_details
      const updatedMovieDetails = {
        adult: movie.adult,
        id: movie.id,
        title: movie.title,
        overview: movie.overview,
        backdropPath: movie.backdrop_path,
        posterPath: movie.poster_path,
        runtime: movie.runtime,
        releaseDate: movie.release_date,
        voteAverage: movie.vote_average,
        voteCount: movie.vote_count,
        budget: movie.budget,
        genres: movie.genres.map(each => ({id: each.id, name: each.name})),
        spokenLanguages: movie.spoken_languages.map(each => ({
          englishName: each.english_name,
          id: each.id,
        })),
      }

      const similar = data.movie_details.similar_movies.map(each => ({
        id: each.id,
        posterPath: each.poster_path,
        title: each.title,
        overview: each.overview,
        backdropPath: each.backdrop_path,
      }))

      this.setState({
        movieDetails: updatedMovieDetails,
        similarMovies: similar,
        status: apiStatus.success,
      })
    } else {
      this.setState({status: apiStatus.failure})
    }
    const {movieDetails, similarMovies} = this.state
    console.log(movieDetails)
    console.log(similarMovies)
  }

  renderLoader = () => (
    <div className="loader_movieDetails" data-testid="loader">
      <Loader type="TailSpin" color="#D81F26" height={50} width={50} />
    </div>
  )

  renderFailure = () => (
    <div className="failure_movieDetails">
      <img
        src="data:image/png;base64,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"
        alt="failure view"
        className="failure_image_for_home_alert"
      />
      <p>Something went wrong. Please try again</p>
      <button onClick={this.getMovieDetails}>Try Again</button>
    </div>
  )

  renderSuccess = () => {
    const {movieDetails, similarMovies} = this.state
    const {
      adult,
      id,
      title,
      overview,
      backdropPath,
      posterPath,
      runtime,
      releaseDate,
      voteAverage,
      voteCount,
      budget,
      genres,
      spokenLanguages,
    } = movieDetails
    const year = new Date(releaseDate).getFullYear()
    const hours = Math.floor(runtime / 60)
    const minutes = runtime % 60
    const formattedDate = format(new Date(releaseDate), 'do MMMM yyyy')

    return (
      <>
        <div
          className="banner-container"
          style={{backgroundImage: `url(${movieDetails.backdropPath})`}}
        >
          <div className="text_container">
            <div>
              <h2 className="heading">{movieDetails.title}</h2>
              <div className="running_time_container">
                <p>{`${hours}h ${minutes}m`}</p>
                <p className="spane_censor_rating">{adult ? 'A' : 'U/A'}</p>
                <p>{year}</p>
              </div>
            </div>
            <p className="banner-description">{movieDetails.overview}</p>
            <button className="play-button">Play</button>
          </div>
        </div>
        <div className="genresDetails_container">
          <div>
            <h4 className="Genres">genres</h4>
            <ul className="genres_list_container">
              {genres.map(each => (
                <li key={each.id}>
                  <p>{each.name}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="Genres">Audio Available</h4>
            <ul className="genres_list_container">
              {spokenLanguages.map(each => (
                <li key={each.id}>
                  <p>{each.englishName}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="Genres">Rating Count</h4>
            <p>{voteCount}</p>
            <h4 className="Genres">Rating Average</h4>
            <p>{voteAverage}</p>
          </div>
          <div>
            <h4 className="Genres">Budget</h4>
            <p>{budget}</p>
            <h4 className="Genres">Release Date</h4>
            <p>{formattedDate}</p>
          </div>
        </div>

        <div className="home-container">
          <h4 className="similar-heading">More like this</h4>
          <ul className="movies-list">
            {similarMovies.map(movie => (
              <PopularMovieItems key={movie.id} movie={movie} />
            ))}
          </ul>
          <Footer />
        </div>
      </>
    )
  }

  render() {
    const {status} = this.state
    const {movieDetails, similarMovies} = this.state
    console.log(movieDetails)
    console.log(similarMovies)

    return (
      <>
        <Header opacity />
        {status === apiStatus.loading && this.renderLoader()}
        {status === apiStatus.failure && this.renderFailure()}
        {status === apiStatus.success && this.renderSuccess()}
      </>
    )
  }
}

export default MovieItemDetails
