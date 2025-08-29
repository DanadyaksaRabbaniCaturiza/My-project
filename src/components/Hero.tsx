import video1 from "../assets/video1.mp4"
import video2 from "../assets/video2.mp4"


const HeroSection=()=>{
return (
<div className=" flex flex-col items-center mt-4 lg:mt-10">
    <h1 className="text-4xl sm:text-6xl lg:text-7xl text-center tracking-wide">
        VitualLir Build 
        <span className="bg-gradient-to-r from-orange-500 to-red-800 text-transparent bg-clip-text">
        {" "}for Developer 
        </span>
    </h1>
    <p className="mt-15 text-center text-wrap max-w-6xl">
        Build faster, ship smarter. Our developer tool streamlines your workflow by automating the repetitive, cutting through complexity, and letting you focus on what matters most—writing great code. Whether you're scaling a startup or powering enterprise apps, we give you the speed, clarity, and flexibility to deliver with confidence.
    </p>
    <div className="flex flex-col justify-center my-10 space-y-10">
  <div className="flex items-center justify-center space-x-4">
    <a href="#" className="bg-gradient-to-r from-orange-500 to-orange-800 px-3 py-4 mx-2 rounded-md">
      Start for free
    </a>
    <a href="#" className="bg-white text-black py-4 px-3 mx-2 rounded-md">
      Documentation
    </a>
  </div>
  <div className="flex mt-4 justify-center">
    <video autoPlay loop muted className="rounded-lg w-1/2 border m-4 border-orange-500">
      <source src={video1} type="video/mp4"/>
    </video>
    <video autoPlay loop muted className="rounded-lg w-1/2 border m-4 border-orange-500">
      <source src={video2} type="video/mp4"/>
    </video>
  </div>
 </div>
</div>
)
} ;
export default HeroSection