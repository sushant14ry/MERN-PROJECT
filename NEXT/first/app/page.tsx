import Image from 'next/image'

const Home = () => {
  return (
    <div className='grid grid-cols-4 gap-4'>
      {
        Array(20).fill(0).map((item,index)=>(
          <div key={index} className='relative w-full h-[200px]'>
            <Image src="https://images.pexels.com/photos/36430103/pexels-photo-36430103.jpeg" 
              // width={200} height={0} 
              alt={`Pic ${index}`}  
              layout='fill'
              objectFit='cover'
              quality={20}
              blurDataURL='/images/abc.jpeg'
              placeholder='blur'
            />
          </div>
        ))
      }
    </div>
  )
}

export default Home
