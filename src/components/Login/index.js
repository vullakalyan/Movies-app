import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'
import './index.css'

class Login extends Component {
  state = {
    username: '',
    password: '',
    errorMsg: '',
    showError: false,
    isShowingPassword: false,
  }

  onChangeUsername = event => {
    this.setState({username: event.target.value})
  }

  onTogleIsShowingPassword = () => {
    this.setState(prevState => ({
      isShowingPassword: !prevState.isShowingPassword,
    }))
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  onSubmitSuccess = jwtToken => {
    Cookies.set('jwt_token', jwtToken, {expires: 30})
    const {history} = this.props
    history.replace('/')
  }

  onSubmitFailure = errorMsg => {
    this.setState({errorMsg, showError: true})
  }

  submitForm = async event => {
    event.preventDefault()
    const {username, password} = this.state

    const userDetails = {username, password}
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    const response = await fetch(url, options)
    const data = await response.json()

    if (response.ok === true) {
      this.onSubmitSuccess(data.jwt_token)
    } else {
      this.onSubmitFailure(data.error_msg)
    }
  }

  render() {
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }

    const {
      username,
      password,
      showError,
      errorMsg,
      isShowingPassword,
    } = this.state
    const showPasswordType = isShowingPassword ? 'text' : 'password'
    return (
      <>
        <div className="login-container">
          <img
            src="https://thumbs.dreamstime.com/b/movie-text-logo-cinema-film-entertainment-industry-png-transparent-image-stylized-related-content-representing-films-364904222.jpg"
            className="login-logo"
            alt="login website logo"
          />
          <form onSubmit={this.submitForm} className="login-form">
            <h3 className="Login">Login</h3>
            <div>
              <label className="login-label" htmlFor="username">
                USERNAME
              </label>
              <br />
              <input
                id="username"
                className="login-input"
                type="text"
                placeholder="Username"
                value={username}
                onChange={this.onChangeUsername}
              />
            </div>
            <div>
              <label className="login-label" htmlFor="password">
                PASSWORD
              </label>
              <br />
              <div className="showing_password_container">
                <input
                  id="password"
                  className="login-input"
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={this.onChangePassword}
                />
              </div>
            </div>

            <button type="submit" className="login-button ">
              Login
            </button>
            {showError && <p className="error-message">{errorMsg}</p>}
          </form>
        </div>
      </>
    )
  }
}

export default Login
