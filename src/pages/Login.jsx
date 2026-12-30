import { Fragment, useState } from "react";
import cartimg from "../assets/images/basket-cart-icon.png";
import { useNavigate, Link } from "react-router-dom";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CustomButton from "./Custombutton";

const Login = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const onSignIn = (e) => {
        if (e) e.preventDefault();
        fetch('https://dummyjson.com/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                username: username,
                password: password,
            }),
        })
            .then(res => res.json())
            .then((result) => {
                if (result.accessToken != null) {
                    localStorage.setItem('userToken', result.accessToken);
                    localStorage.setItem('userInfo', JSON.stringify({
                        username: result.username || username,
                        firstName: result.firstName || username,
                        lastName: result.lastName || "",
                        email: result.email || "",
                        image: result.image || "",
                    }));
                    navigate("/home");
                } else {
                    alert("Invalid username and password");
                }
            });
    };

    return (
        <Fragment>
            <div className="login-page-bg">
                <section className="login-section anim-fade-up">
                    <Link to="/" className="login-back-link d-inline-flex align-items-center gap-1 mb-4">
                        <ArrowBackIcon fontSize="small" />
                        Back to Home
                    </Link>

                    <div className="login-titleimg text-center anim-float-gentle">
                        <img src={cartimg} alt="Trendy Traverse" />
                    </div>

                    <form onSubmit={onSignIn}>
                        <h3 className="text-center fw-bold mt-4">Welcome to shop</h3>
                        <p className="text-center text-muted small mb-0">
                            Sign in to continue to Trendy Traverse
                        </p>

                        <div className="form-floating mt-4 mb-3">
                            <input
                                onChange={(e) => setUsername(e.target.value)}
                                type="text"
                                className="form-control"
                                id="floatingInput"
                                placeholder="username"
                                value={username}
                                required
                            />
                            <label htmlFor="floatingInput">Username</label>
                            <small className="demo-hint">
                                Demo username: <strong>emilys</strong>
                            </small>
                        </div>


                        <div className="form-floating">
                            <input
                                onChange={(e) => setPassword(e.target.value)}
                                type="password"
                                className="form-control"
                                id="floatingPassword"
                                placeholder="Password"
                                value={password}
                                required
                            />
                            <label htmlFor="floatingPassword">Password</label>
                            <small className="demo-hint">
                                Demo password: <strong>emilyspass</strong>
                            </small>
                        </div>


                        <div className="mt-3">
                            <a href="#forgot" onClick={(e) => e.preventDefault()}>Forgot password?</a>
                        </div>

                        <div className="d-grid mt-3">
                            <CustomButton btnStyle="btn btnbgcolor py-2 login-submit-btn" btntype="submit" title={"Shop"} />
                        </div>

                        <div className="text-center mt-3">
                            Don&apos;t have an account? <a href="#signup" onClick={(e) => e.preventDefault()}>Sign up</a>
                        </div>
                    </form>
                </section>
            </div>
        </Fragment>
    );
};

export default Login;
