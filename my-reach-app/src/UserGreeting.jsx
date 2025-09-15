import PropTypes from 'prop-types';
function usergreeting(props) {

    const welcome_message = <h2 className="loggin-message">Welcome {props.username}</h2>

    const login_message = <h2 className="welcome-message">Please login</h2>

    return (props.is_loggin ? welcome_message : login_message);
}
usergreeting.prototype = {
    is_loggin: PropTypes.bool,
    username: PropTypes.string,
}
usergreeting.defaultProps = {
    is_loggin: false,
    username: "Guest",
}
export default usergreeting;