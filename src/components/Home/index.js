import './index.css'
import {Component} from 'react'
import Cookies from 'js-cookie'
import Slider from 'react-slick'
import Header from '../Header'
import LoaderView from '../LoaderView'
import FailureView from '../FailureView'
import MovieItem from '../MovieItem'
import Footer from '../Footer'
// slider
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

const settings = {
  dots: false,
  infinite: false,
  speed: 500,
  slidesToShow: 4,
  slidesToScroll: 1,
  arrows: true,
  responsive: [
    {
      breakpoint: 1024, // tablet
      settings: {
        slidesToShow: 2,
      },
    },
    {
      breakpoint: 768, // mobile
      settings: {
        slidesToShow: 2,
      },
    },
    {
      breakpoint: 576, // small mobile
      settings: {
        slidesToShow: 2,
      },
    },
  ],
}

const apiStatus = {
  initial: 'INITIAL',
  loading: 'LOADING',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const trendingUrl = 'https://apis.ccbp.in/movies-app/trending-movies'
const originalsUrl = 'https://apis.ccbp.in/movies-app/originals'

class Home extends Component {
  state = {
    trendingMovies: [],
    originalsMovies: [],
    bannerMovie: {},
    trendingStatus: apiStatus.initial,
    originalsStatus: apiStatus.initial,
    bannerMovieStatus: apiStatus.initial,
  }

  componentDidMount() {
    this.getTrendingMovies()
    this.getOriginalsMovies()
  }

  getTrendingMovies = async () => {
    this.setState({trendingStatus: apiStatus.loading})
    const jwtToken = Cookies.get('jwt_token')

    const response = await fetch(trendingUrl, {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    })

    if (response.ok) {
      const data = await response.json()
      const updatedData = data.results.map(each => ({
        id: each.id,
        title: each.title,
        posterPath: each.poster_path,
      }))

      this.setState({
        trendingMovies: updatedData,
        trendingStatus: apiStatus.success,
      })
    } else {
      this.setState({trendingStatus: apiStatus.failure})
    }
  }

  getOriginalsMovies = async () => {
    this.setState({
      originalsStatus: apiStatus.loading,
      bannerMovieStatus: apiStatus.loading,
    })
    const jwtToken = Cookies.get('jwt_token')

    const response = await fetch(originalsUrl, {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    })

    if (response.ok === true) {
      const data = await response.json()
      const updatedData = data.results.map(each => ({
        id: each.id,
        title: each.title,
        posterPath: each.poster_path,
        overview: each.overview,
      }))

      const randomMovie =
        updatedData[Math.floor(Math.random() * updatedData.length)]

      this.setState({
        originalsMovies: updatedData,
        bannerMovie: randomMovie,
        originalsStatus: apiStatus.success,
        bannerMovieStatus: apiStatus.success,
      })
    } else {
      this.setState({
        originalsStatus: apiStatus.failure,
        bannerMovieStatus: apiStatus.failure,
      })
    }
  }

  bannerMovieView = () => {
    const {bannerMovie} = this.state
    return (
      <div
        className="banner-container"
        style={{backgroundImage: `url(${bannerMovie.posterPath})`}}
      >
        <div className="text_container">
          <h1 className="banner-title">{bannerMovie.title}</h1>
          <p className="banner-description">{bannerMovie.overview}</p>

          <button className="play-button">Play</button>
        </div>
      </div>
    )
  }

  renderTrendingSection = () => {
    const {trendingStatus, trendingMovies} = this.state

    switch (trendingStatus) {
      case apiStatus.loading:
        return <LoaderView />
      case apiStatus.failure:
        return <FailureView retry={this.getTrendingMovies} />
      case apiStatus.success:
        return (
          <div className="slider_container">
            <Slider {...settings}>
              {trendingMovies.map(movie => (
                <MovieItem key={movie.id} movie={movie} />
              ))}
            </Slider>
          </div>
        )
      default:
        return null
    }
  }

  renderOriginalsSection = () => {
    const {originalsStatus, originalsMovies} = this.state

    switch (originalsStatus) {
      case apiStatus.loading:
        return <LoaderView />
      case apiStatus.failure:
        return <FailureView retry={this.getOriginalsMovies} />
      case apiStatus.success:
        return (
          <div className="slider_container">
            <Slider {...settings}>
              {originalsMovies.map(movie => (
                <MovieItem key={movie.id} movie={movie} />
              ))}
            </Slider>
          </div>
        )
      default:
        return null
    }
  }

  renderBannerMovieSection = () => {
    const {bannerMovieStatus} = this.state
    switch (bannerMovieStatus) {
      case apiStatus.loading:
        return (
          <div id="movie_banner_container_failure">
            <LoaderView />
          </div>
        )
      case apiStatus.failure:
        return (
          <div id="movie_banner_container_failure">
            <FailureView retry={this.getOriginalsMovies} />
          </div>
        )

      case apiStatus.success:
        return this.bannerMovieView()
      default:
        return null
    }
  }

  render() {
    return (
      <>
        <Header opacity fontWeightHome />
        {this.renderBannerMovieSection()}
        <div className="home-container">
          <div className="bottom_section">
            <div className="movies-section">
              <h2>Trending Now</h2>
              {this.renderTrendingSection()}
            </div>

            <div className="movies-section">
              <h2>Originals</h2>
              {this.renderOriginalsSection()}
            </div>
          </div>
          <Footer />
        </div>
      </>
    )
  }
}

export default Home
