import React from 'react'
import { IoPersonCircle } from "react-icons/io5";
import { FaHeart } from "react-icons/fa";
import { useSelector } from 'react-redux';
import { IoBagAdd } from "react-icons/io5";
import {Link} from 'react-router-dom'

const Header = () => {
    
const bag = useSelector(store => store.bag)
  return (
    <div>
         <header>
        <div className="logo_container">
            <Link to="/"><img className="myntra_home" src="images/myntra_logo.webp" alt="Myntra Home"/></Link>
        </div>
        <nav className="nav_bar">
            <span className="bag-item-count">{bag.length}</span>
        </nav>
        <div className="search_bar">
            <span className="material-symbols-outlined search_icon">search</span>
            <input className="search_input" placeholder="Search for products, brands and more"/>
        </div>
        <div className="action_bar">
            <div className="action_container">
                <IoPersonCircle />
                <span className="action_name">Profile</span>
            </div>

            <div className="action_container">
              <FaHeart />
                <span className="action_name">Wishlist</span>
            </div>

            <Link className="action_container" to="/bag">
               <IoBagAdd />
                <span className="action_name">Bag</span>
                <span className="bag-item-count">0</span>
            </Link>
        </div>
    </header>
    </div>
  )
}

export default Header