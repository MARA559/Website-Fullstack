import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'
const Footer = () => {
  return (
    <div className='footer'id='footer'>
      <div className="foter-content">
        <div className="footer-content-left">
          <img src={assets.logo} alt="" />
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed accusamus mollitia, esse minima earum exercitationem nam laborum magnam neque dignissimos labore facere asperiores doloremque natus enim, possimus accusantium molestias iure.</p>
          <div className="footer-social-icons">

<img src={assets.facebook_icon} alt="" />
<img src={assets.twitter_icon} alt="" />
<img src={assets.linkedin_icon} alt="" />            
          </div>
        </div>
        <div className="footer-content-center">
          <h2>COMPANY</h2>
          <ul>
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy Policy</li>
          </ul>

        </div>
        <div className="footer-content-right">
          <h2>GET IN TOUCH</h2>
          <ul>
            <li>+355 684236679</li>
            <li>maraflavio88@gmail.com</li>
          </ul>

        </div>
      </div>
      <hr />
      <p className="footer-copuright">Copyright 2025 © Tomato.com - All Right Reserved. <br />Punuar nga Mara</p>
    </div>
  )
}

export default Footer
