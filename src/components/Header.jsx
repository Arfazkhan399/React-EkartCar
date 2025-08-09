import React from 'react';
import logo from '../images/logo1.png'
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import "./header.css";

const Header = () => {

    const { cartItems } = useSelector(state => state.cart);
    const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

    return (
        <nav className="navbar text-light  navbar-expand-lg navbar-info">
            <div className="container-fluid">
                {/* Logo */}
                <Link className="navbar-brand" to='/' >
                    <img src={logo} alt="logo" width="45" height="45" className="d-inline-block align-top" />
                    {' '}
                    <h4>CAR-HUB</h4>
                </Link>

                {/* Toggler for mobile view */}
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                    aria-controls="navbarNav"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
 
                {/* Navigation Links */}
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item">
                            <Link className="nav-link active " to='/'>
                                <i className="fas fa-home"></i> <h6>Home</h6>
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to='/users'>
                                <i className="fas fa-users"></i> <h6>Users</h6>
                            </Link>
                        </li>
                        <li>
                            <Link className="nav-link" to='/products'>
                                <i className="fas fa-book"></i> <h6>Products</h6>
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link to="/cart" className="nav-link">
                                <i className="fas fa-shopping-cart"></i><h6>Cart</h6> 
                                <span className="count">{cartCount}</span>
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
};
 
export default Header;