import { testimonials } from "../constants"

const Testimonials=()=>{
return (
    <div className="mt-20 ">
        <h2 className="text-3xl sm:text-5xl lg:text-6xl text-center mb-20">
            What people are saying 
        </h2>
        <div className="flex flex-wrap justify-center">
        {testimonials.map((item,index)=>(
            <div key={index} className=" w-full sm:1/2 lg:w-1/3" >
                <div className="border border-neutral-500 rounded-xl m-2 p-10">
                <p>{item.text}</p>
                <div className="flex mt-8 items-start">
                    <img className="h-12 w-12 rounded-full border border-neutral-500" src={item.image} alt={item.user}/>
                    <div className="mx-4 text-sm font-light">
                        <h6>{item.user}</h6>
                        <span>{item.company}</span>
                    </div>
                </div> 
            </div>
        </div>
    ))}
    </div>
</div>
)}
export default Testimonials