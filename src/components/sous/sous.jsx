import sous from '../../assets/sous.png'
import left from '../../assets/left.png'
import right from '../../assets/right.png'

const Sous = () => {
  return (
    <div className="container max-w-[1540px] m-auto">
      <div className="banner w-full h-[686px] flex items-center">
        <img src={sous} alt="sous" />
        <div className="banner_text w-[426px] h-[340px]">
          <span className='text-2xl text-[#FF9401]'>About_us</span>
          <h1 className='w-[386px] h-[100px] text-5xl font-bold mt-[10px]'>Simple Way of
            Eating Delicious</h1>
          <p className='w-[404px] h-[99px] text-xl mt-3'>Keep healthy food readily available. When you get hungry, you’re more likely to eat the first thing you see on the counter or in the</p>
          <button className='w-[243px] h-[52px] mt-[40px] text-xl rounded-4xl text-[#ffffff] bg-[#FF9401]'>Explore our story</button>
        </div>
      </div>
      <div className="img w-full flex justify-between mt-[-60px]">
        <img src={left} alt="food" />
        <img src={right} alt="food" />
      </div>
    </div>

  );
};

export default Sous;