import home from '../../assets/home.png'
import truck from '../../assets/truck.png'
import mouth from '../../assets/mouth.png'



const Card = () => {
  return (
    <div className="container max-w-[1540px] m-auto">
      <center className='mt-[-140px]'>
        <div className="wrapper w-[971px] h-[466px] ">
          <div className="wrapper_text ">
            <span className='text-[#FF9401] text-2xl'>Features</span>
            <h1 className='text-5xl  font-bold'>Our Awesome Services</h1>
          </div>
          <div className="wrapper_card w-[971px] flex gap-35 mt-[50px] ">
            <div className="card w-[245px] h-[306px]">
              <img src={home} alt="home.img" />
              <h4 className='text-2xl font-bold mt-[10px]'>Quality Food</h4>
              <p className='w-[205px] h-[116px] text-center text-1xl font-normal'>Keep healthy food readily available. When you get hungry, you’re more likely to </p>
            </div>
            <div className="card w-[245px] h-[306px]">
              <img src={mouth} alt="smile" />
              <h4 className='text-2xl font-bold mt-[10px]'>Super Taste</h4>
              <p className='w-[205px] h-[116px] text-center text-1xl font-normal'>Keep healthy food readily available. When you get hungry, you’re more likely to </p>
            </div>
            <div className="card w-[245px] h-[306px] mt-[-12px]">
              <img src={truck} alt="truck"/>
              <h4 className='text-2xl font-bold mt-[10px]'>Fast Delivery</h4>
              <p className='w-[205px] h-[116px] text-center text-1xl font-normal mt'>Keep healthy food readily available. When you get hungry, you’re more likely to </p>
            </div>
          </div>
        </div>
      </center>
    </div>
  );
};
export default Card;