import {Link} from 'react-router-dom'
import './index.css'

const MovieItem = ({movie}) => (
  <div className="movie-card">
    <Link to={`/movies/${movie.id}`}>
      <img src={movie.posterPath} alt={movie.title} className="movie-poster" />
    </Link>
  </div>
)

export default MovieItem
/*
data-testid="movieItem"
*/
