import bioled from '../../assets/Rectangle 30.png'
import melba from '../../assets/Rectangle 31.png'
import steak from '../../assets/Rectangle 32.png'
import pal from '../../assets/palochka.png'
import left from '../../assets/4.png'
import right from '../../assets/7.png'

const Recipes = () => {
  return (
    <div className="container max-w-[1540px] m-auto">
      <div className="recipes w-full">
        <div className="recipes_text text-center">
          <span className='text-[#FF9401] text-2xl'>Recipes</span>
          <h1 className='text-5xl  font-bold flex gap-5 ml-[540px]'>Most Popular Items <img src={pal} alt="food" className='mt-[-20px]' /></h1>
        </div>
        <center>
        <div className="recipes_card flex gap-[54px] w-[1170px] h-[362px] mt-[50px]">
          <div className="card w-[354px] h-[362px] rounded-xl bg-[#FFFFFF] p-[15px] border-[1px]">
            <img src={bioled} alt="steak" />
            <div className="star flex items-center justify-between mt-[30px]">
              <h3 className='text-[20px] font-meduim'>Flame-boiled dish</h3>
              <span className='text-xl text-[#818181]'>8.5</span>
            </div>
            <div className="btn flex justify-between mt-[20px]">
              <button className='w-[100px] h-[22px] rounded-3xl bg-[#C4C4C442] text-[12px]'>ADD TO CART</button>
              <span className='text-[#FF9401] font-bold text-1xl'>$19.99</span>
            </div>
          </div>
          <div className="card w-[354px] h-[362px] rounded-xl bg-[#FFFFFF] border-[1px] p-[15px]">
            <img src={melba} alt="steak" />
            <div className="star flex items-center justify-between mt-[30px]">
              <h3 className='text-[20px] font-meduim'>Peach Melba dish</h3>
              <span className='text-xl text-[#818181]'>9.5</span>
            </div>
            <div className="btn flex justify-between mt-[20px]">
              <button className='w-[100px] h-[22px] rounded-3xl bg-[#C4C4C442] text-[12px]'>ADD TO CART</button>
              <span  className='text-[#FF9401] font-bold text-1xl'>$20.99</span>
            </div>
          </div>
          <div className="card border-[1px] w-[354px] h-[362px] rounded-xl bg-[#FFFFFF] p-[15px]">
            <img src={steak}  alt="steak" />
            <div className="star flex items-center justify-between mt-[30px]"> 
              <h3 className='text-[20px] font-meduim'>Delmonico Steak dish</h3>
              <span className='text-xl text-[#818181]'>8.0</span>
            </div>
            <div className="btn flex justify-between mt-[20px]">
              <button className='w-[100px] h-[22px] rounded-3xl bg-[#C4C4C442] text-[12px]'>ADD TO CART</button>
              <span className='text-[#FF9401] font-bold text-1xl'>$18.99</span>
            </div>
          </div>
        </div>
        <button className='w-[243px] h-[52px] mt-[40px] text-xl rounded-4xl text-[#ffffff] bg-[#FF9401]'>See more recipes</button>
        </center>
      </div>
      <div className="image w-full flex justify-between">
      <img src={right} alt="food" className='w-[400px] h-[300px]' />
      <img src={left} alt="food" className='w-[400px] h-[300px]' />
      </div>
    </div>
  );
};
export default Recipes;