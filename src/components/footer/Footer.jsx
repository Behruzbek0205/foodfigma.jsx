import logo from '../../assets/logo.svg';
import { BsGlobe } from "react-icons/bs";
import { FaRegEnvelope } from "react-icons/fa6";
import ananas from '../../assets/ananas.png';
import heart from '../../assets/love.png';

const Footer = () => {
  return (
    <div className='container max-w-[1540px] mx-auto'>
      <footer className='bg-gradient-to-r from-[#FF9401] to-[#FFEDD3] mt-[50px]'>
        <div className="footer_text flex items-center">
        <img src={ananas} alt="ananas" />
        <ul>
        <div className="logo flex gap-2 mt-[50px]">
        <img src={logo} alt="logo" className='flex' />
        <span className='text-2xl'>f.palace</span>
        </div>
          <li className='flex items-center gap-[13px] text-xl mt-[10px]'><FaRegEnvelope /> info@food_palace.com</li>
          <li className='flex items-center gap-[13px] text-xl mt-[10px]'><BsGlobe /> Www.Food_palace.com</li>
        </ul>
        </div>
        <div className="ul w-[900px]  flex ml-[600px] mt-[-210px]">
          <div className="card  w-[196px]">
            <h3 className='font-semibold text-[24px] '>Our menu</h3>
            <ul className='leading-[52px]'>
              <li>
                <a href="/" className='text-[18px] text-[#685D5D]'>Breakfast</a>
              </li>
              <li>
                <a href="/"  className='text-[18px] text-[#685D5D]'>Lunce</a>
              </li>
              <li>
                <a href="/"  className='text-[18px] text-[#685D5D]'>Dinner</a>
              </li>
            </ul>
          </div>
          <div className="card  w-[207px]">
            <h3 className='font-semibold text-[24px] '>Information</h3>
            <ul className='leading-[52px]'>
              <li>
                <a href="/"  className='text-[18px] text-[#685D5D]'>About us</a>
              </li>
              <li>
                <a href="/"  className='text-[18px] text-[#685D5D]'>Testimonial</a>
              </li>
              <li>
                <a href="/"  className='text-[18px] text-[#685D5D]'>Event</a>
              </li>
            </ul>
          </div>
          <div className="card  w-[206px]">
            <h3 className='font-semibold text-[24px] '>Useful Links</h3>
            <ul className='leading-[52px]'>
              <li>
                <a href="/"  className='text-[18px] text-[#685D5D]'>Services</a>
              </li>
              <li>
                <a href="/"  className='text-[18px] text-[#685D5D]'>Support</a>
              </li>
              <li>
                <a href="/"  className='text-[18px] text-[#685D5D]'>Conditions</a>
              </li>
            </ul>
          </div>
          <div className="card w-[237px]">
            <h3 className='font-semibold text-[24px] '>Social Handles</h3>
            <ul className='leading-[52px]'>
              <li>
                <a href="/"  className='text-[18px] underline'>Facebook</a>
              </li>
              <li>
                <a href="/"  className='text-[18px] underline'>Twitter</a>
              </li>
              <li>
                <a href="/"  className='text-[18px] underline'>Youtube</a>
              </li>
              <div className="card">
              <img src={heart} alt="love" className="absolute top-[4180px] left-[1400px]" />

              </div>
            </ul>
          </div>
        </div>
        <p className='text-xl text-center mt-9 text-[#685D5D]'>Created with  ❤️  by  Sajib Das Supriyo for Twinkle Creative. All rights reserved</p>
      </footer>
    </div>
  )
}

export default Footer