import { FaBars, FaTimes } from "react-icons/fa";

export default function Header({mobileMenuOpen,setMobileMenuOpen,toggleMobileMenu}){
    return(
        <header className="bg-white shadow-sm fixed w-full top-0 z-50">
                <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                  <a href="#" className="text-2xl font-bold text-gray-800">Have<span className="text-red-500">Drop</span></a>
                  
                  {/* Desktop Navigation */}
                  <nav className="hidden md:flex space-x-8">
                    <a href="#about" className="text-gray-600 hover:text-red-500 font-medium">About</a>
                    <a href="#process" className="text-gray-600 hover:text-red-500 font-medium">Process</a>
                    <a href="#case-study" className="text-gray-600 hover:text-red-500 font-medium">Case Study</a>
                    <a href="#skills" className="text-gray-600 hover:text-red-500 font-medium">Skills</a>
                    <a href="#contact" className="text-gray-600 hover:text-red-500 font-medium">Contact</a>
                  </nav>
                  
                  {/* Mobile Menu Button */}
                  <button 
                    className="md:hidden text-gray-600"
                    onClick={toggleMobileMenu}
                  >
                    {mobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
                  </button>
                </div>
                
                {/* Mobile Navigation */}
                {mobileMenuOpen && (
                  <div className="md:hidden bg-white py-4 px-4 border-t">
                    <div className="flex flex-col space-y-4">
                      <a href="#about" className="text-gray-600 hover:text-red-500 font-medium">About</a>
                      <a href="#process" className="text-gray-600 hover:text-red-500 font-medium">Process</a>
                      <a href="#case-study" className="text-gray-600 hover:text-red-500 font-medium">Case Study</a>
                      <a href="#skills" className="text-gray-600 hover:text-red-500 font-medium">Skills</a>
                      <a href="#contact" className="text-gray-600 hover:text-red-500 font-medium">Contact</a>
                    </div>
                  </div>
                )}
              </header>
    )
}