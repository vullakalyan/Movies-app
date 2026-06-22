import {Link} from 'react-router-dom'
import './index.css'

const PopularMovieItems = ({movie}) => (
  <li className="movie-card">
    <Link to={`/movies/${movie.id}`}>
      <img src={movie.posterPath} alt={movie.title} className="movie-poster" />
    </Link>
  </li>
)

export default PopularMovieItems
/*
data-testid="movieItem"
*/
