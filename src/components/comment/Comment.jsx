import heart from '../../assets/heart.png'

const Comment = () => {
  return (
    <div  className='container max-w-[1540px] m-auto '>
      <div className="comment w-[1280px] h-[544px] flex ml-[200px] mt-[100px] gap-[100px]">
        <div className="comment_text w-[356px] h-[434px] mt-[90px]" >
          <span className='text-[#FF9401] text-2xl '>Testimonial</span>
          <h1 className='text-5xl  font-bold mt-[20px]'>That’s what our 
          Client Says</h1>
          <p className='w-[353px] h-[130px] text-xl mt-[20px]'>“Food palace is an awesome place. Food is everything we are. It’s an extension of nationalist feeling, ethnic feeling, your personal history, your province”</p>
          <h3 className='text-2xl'>Jessica Parker</h3>
          <h4 className='text-[14px] mt-[10px]'>Product Designer @ Kitty</h4>
        </div>
        <div className="comment_img">
          <img src={heart} alt="heart" />
        </div>
      </div>
    </div>
  )
}

export default Comment;