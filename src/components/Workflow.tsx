import {CheckCircle2} from "lucide-react"
import code from "../assets/code.jpg"
import { checklistItems } from "../constants"

const Workflow = () => {
    return (
<div className="mt-20">
    <h2 className="text-3xl sm:text-5xl lg:text-6xl text-center mt-4 tracking-wide">
        Accelerate your 
        <span className=" bg-gradient-to-r from-orange-500 to-red-800 text-transparent bg-clip-text text-3xl sm:text-5xl lg:text-6xl text-center mt-4 tracking-wide">
    {" "}coding workflow
    </span>
    </h2>
    <div className="flex flex-wrap justify-center mt-20  ">
        <img className="rounded-md w-full lg:w-1/2 " src={code} alt="code" />
        <div className="w-full lg:w-1/2 ">
                {checklistItems.map((item,index)=>( 
                <div className="flex mb-12" key={index}>
                    <div className="flex items-center justify-center text-orange-500 text-sm m-2 mx-6 h-10 w-10 ">
                        <CheckCircle2 />
                    </div>
                    <div>
                        <h5 className="font-medium mt-1 mb-1 text-xl">
                            {item.title}
                        </h5>
                        <p className="text-neutral-500 text-md">
                            {item.description}
                        </p>
                    </div>
                </div>
))}
        </div>
    </div>
</div>
    )
} 
export default Workflow