import './index.css'
import {FaGoogle, FaTwitter, FaInstagram, FaYoutube} from 'react-icons/fa'

const Footer = () => (
  <div className="footer_container_unique">
    <ul className="footer_unorder_list">
      <li>
        <FaGoogle />
      </li>
      <li>
        <FaTwitter />
      </li>
      <li>
        <FaInstagram />
      </li>
      <li>
        <FaYoutube />
      </li>
    </ul>
    <p>Contact Us</p>
  </div>
)

export default Footer
