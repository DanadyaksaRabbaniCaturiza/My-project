import { features } from "../constants"

const FeatureSection =() => {
    return (
        <div className="relative border-b border-neutral-800 min-h-[800px]">
            <div className="text-center">
                <span className="bg-neutral-900 text-white rounded-full h-6 text-sm text-bold px-4 py-2 uppercase font-medium">
                    features
                </span>
                <h2 className="text-3xl sm:text-5xl lg:text-6xl mt-10 lg:mt-20 tracking-wide">
                    Easily build
                    <span className="bg-gradient-to-r from-orange-500 to-red-800 text-transparent bg-clip-text">
                    {" "}Your Code
                </span>
                </h2>
            </div>
            <div className="flex flex-wrap mt-10 lg:mt-20">
                {features.map((feature,index)=>(
                    <div key={index} className="w-full sm:1/2 lg:w-1/3">
                        <div className="flex">
                          <div className="flex mx-6 p-4 w-16 h-10 items-center justify-center bg-neutral-800 rounded-full">
                            {feature.icon}
                          </div>
                          <div>
                            <h1 className="mt-1 mb-6 text-xl text-orange-500">{feature.text}</h1>
                            <p className="text-md p-2 mb-20">{feature.description}</p>
                          </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
export default FeatureSection