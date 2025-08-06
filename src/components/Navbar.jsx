import { FaHome,FaInfoCircle,FaServicestack,FaEnvelope } from "react-icons/fa"

function Navbar(){
    return(
        <nav className="bg-gray-900 text-white p-4">
      <div className="container mx-auto flex items-center justify-between">
        <h1 className="text-2xl font-bold">🚀My website</h1>
      <ul className="flex space-x-6">
        <li>
          <a href=""  className="flex items-center gap-1 hover:text-blue-500">
            <FaHome/>
            Home
            </a>
        </li>
        <li>
          <a href=""  className="flex items-center gap-1 hover:text-blue-500">
            <FaInfoCircle/>
            About
            </a>
        </li>
        <li>
          <a href=""  className="flex items-center gap-1 hover:text-blue-500">
            <FaServicestack/>
            Services
            </a>
        </li>
        <li>
          <a href=""  className="flex items-center gap-1 hover:text-blue-500">
            <FaEnvelope/>
            Contact
            </a>
        </li>
      </ul>
      </div>
    </nav>
    );
}

export default Navbar;