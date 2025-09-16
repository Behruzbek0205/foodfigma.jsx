import logo from '../../assets/logo.svg';
import sandwich from '../../assets/sandwich.png'
import { AiOutlineSearch } from "react-icons/ai";
import { BsFillBagFill } from "react-icons/bs";
import { FaBarsStaggered } from "react-icons/fa6";


const Header = () => {
  return (
    <div className="container max-w-[1540px] mx-auto">
      <header className=' w-full flex items-center justify-around'>
      <div className="image flex gap-1">
      <img src={logo} alt="logo" />
      <span className='text-2xl'>f.palace</span>
      </div>
      <div className="img">
        <img src={sandwich} alt="sandwich" />
      </div>
      <div className="icons flex gap-22 text-2xl">
      <AiOutlineSearch />
      <BsFillBagFill />
      <FaBarsStaggered />

      </div>
      </header>
    </div>
  );
};

export default Header;
