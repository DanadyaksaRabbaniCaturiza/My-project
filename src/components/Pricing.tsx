import { pricingOptions } from "../constants";
import { CheckCircle2 } from "lucide-react";

const Pricing = () => {
  return (
    <div className="mt-20">
      <h2 className="text-3xl sm:text-5xl lg:text-6xl text-center mt-4 my-8 tracking-wider">
        Pricing
      </h2>
      <div className="flex flex-wrap mt-15 ">
        {pricingOptions.map((option, index) => (
          <div className=" w-full sm:w-1/2 lg:w-1/3" key={index}>
            <div className="border border-neutral-300 rounded-xl m-2 p-10">
              <p className="text-xl">
                {option.title}
                {option.title == "Pro" && (
                  <span className="text-orange-500 mx-2 my-1 text-sm">
                    (Most popular)
                  </span>
                )}
              </p>
              <p className="mb-6 mt-2">
                <span className="text-5xl mt-2">{option.price}</span>
                <span> /Monts </span>
              </p>
              <ul>
                {option.features.map((features, index) => (
                  <li className="mt-8 mb-4 flex items-center" key={index}>
                    <CheckCircle2 />
                    <span className="ml-6">{features}</span>
                  </li>
                ))}
              </ul>
              <a className="inline-flex justify-center items-center text-center traking-tight text-xl hover:bg-orange-500 border border-white hover:border-orange-500 rounded-lg transition duration-200 w-full h-12 p-4 mt-4">
                Subcribe
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Pricing;
