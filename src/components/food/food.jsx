import tarelka from '../../assets/tarelka.png'
import { FaInstagram } from "react-icons/fa";
import { RiFacebookFill } from "react-icons/ri";
import { FaTwitter } from "react-icons/fa";
// import dumoloq from '../../assets/dimoloq.png';
// import orta from '../../assets/orata.png'


const food = () =>{
  return(
   <div className="container max-w-[1540px] mx-auto">
     <div className="box w-[1225px] h-870px flex items-center ml-[165px] m-auto">
      <div className="box-text">
        <span className='text-2xl text-[#FF9401] '>__Restaurant</span>
        <h1 className='text-8xl  font-bold mt-16px'>Good Food</h1>
        <h2  className='text-8xl  font-bold w-[508px]'>Good Mood</h2>
        <p className='w-[497px] text-xl mt-2.5'>The food palace is an neighborhood restaurent serving seasonal global cuisine driven by the faire.</p>
        <button className='w-[243px] h-[52px] mt-[40px] text-xl rounded-4xl text-[#ffffff] bg-[#FF9401]'>Explore food menu</button>
        <div className="icons flex mt-[40px] text-2xl gap-10">
        <RiFacebookFill />
        <FaInstagram />
        <FaTwitter />
        </div>
      </div>
      <div className="box-img">
      <img src={tarelka} alt="food" />
      </div>
    </div>
   </div>
  );
};

export default food;