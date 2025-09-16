import app  from '../../assets/app.png'
import phone from '../../assets/phone.png'
const Install = () => {
  return (
    <div className='container max-w-[1540px] m-auto'>
      <div className="box w-[1174px] h-[564px] flex gap-[110px] ml-[150px] ">
        <div className="box_img">
          <img src={app} alt="phone" />
        </div>
        <div className="box_text w-[451px] h-[462px] mt-[100px]">
        <span className='text-[#FF9401] text-2xl'>Take away</span>
        <h1 className='text-5xl  font-bold mt-2'>Simple Way To
        Order Your Food</h1>
        <p  className='w-[404px] h-[99px] text-xl mt-3'>Keep healthy food readily available. When you get hungry, you’re more likely to eat the first thing you see on the counter or in the cupboard.</p>
        <img src={phone} alt="app" />
        </div>
      </div>
    </div>
  )
}

export default Install;