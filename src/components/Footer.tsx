import { communityLinks, platformLinks, resourcesLinks } from "../constants";

const Footer = () => {
    return (
        <footer className="mt-20 py-10 border-t border-neutral-300">
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-y-6">
                <div>
                    <h3 className="text-md font-semibold">Resource</h3>
                    <ul className="mt-2">
                        {resourcesLinks.map((link,index)=>(
                            <li key={index} className="my-1">
                                <a href={link.href} className="text-neutral-300 hover:text-white">{link.text}</a>
                            </li>
                        ))}
                    </ul>
                </div>
                <div>
                    <h3 className="text-md font-semibold">PlatformLink</h3>
                    <ul className="mt-2">
                        {platformLinks.map((link,index)=>(
                            <li key={index} className="my-1">
                                <a href={link.href} className="text-neutral-300 hover:text-white">{link.text}</a>
                            </li>
                        ))}
                    </ul>
                </div>
                <div>
                    <h3 className="text-md font-semibold">PlatformLink</h3>
                    <ul className="mt-2">
                        {communityLinks.map((link,index)=>(
                            <li key={index} className="my-1">
                                <a href={link.href} className="text-neutral-300 hover:text-white">{link.text}</a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </footer>
       
    )};
export default Footer