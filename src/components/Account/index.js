import './index.css'
import Cookies from 'js-cookie'
import Footer from '../Footer'
import Header from '../Header'

const Account = props => {
  const logout = () => {
    const {history} = props
    Cookies.remove('jwt_token')
    history.replace('/login')
  }
  return (
    <>
      <Header fontWeightAccount />
      <div className="Account_container_background">
        <div className="Account_container">
          <h2>Account</h2>
          <hr className="horizental_line" />

          <p className="Member_ship">
            Member ship
            <p className="rahulMail">
              rahul@gmail.com
              <p className="rahulPassword">Password: ************</p>
            </p>
          </p>
          <hr className="horizental_line" />
          <p className="Member_ship">
            Plan details
            <p className="rahulMail">Premium</p>
            <p className="rahulMail Ultra">Ultra HD</p>
          </p>
          <hr className="horizental_line" />
        </div>
        <button
          type="button"
          className="logoutButton_uniquely"
          onClick={logout}
        >
          Logout
        </button>
      </div>

      <Footer />
    </>
  )
}
export default Account
/*

logOut = () => {
    const {history} = this.props
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  */
