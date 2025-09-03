
import MainSlider from '../MainSlider/MainSlider'

export default function Projects() {

  return (
    <div className='w-full overflow-hidden container mx-auto py-4 pt-4 px-6 md:px-20 lg:px-32 my-20 ' id='Projects'>
      <h1 className=' text-2xl sm:text-4xl font-bold mb-2 text-center '  >projects <span className=' underline underline-offset-4 decoration-1 under font-light'>Completed</span></h1>
      <p className=' text-center text-gray-500 mb-8 max-w-80 mx-auto'>Crafting Spaces, Bulding Legacies-Explore Our Portfolio</p>

      {/* project slider container */} 
      <MainSlider/>
    </div>
  )
}
