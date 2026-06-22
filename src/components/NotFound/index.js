import './index.css'
import {Link} from 'react-router-dom'

const NotFound = props => (
  <div className="not_found_container">
    <h3>Lost Your Way</h3>
    <p>
      we are sorry, the page you requested could not be found Please go back to
      the homepage
    </p>
    <Link className="button_link" to="/">
      <button className="play-button">Go to Home</button>
    </Link>
  </div>
)
export default NotFound
