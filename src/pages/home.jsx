import Navbar from "../components/navbar"
import Footer from "../components/footer"
import nova from "../assets/nova.jpg"
import { Link } from "react-router-dom"

function Home() {
    return (
        <div className="min-h-screen flex flex-col ">
            <Navbar />
            <img src={nova} alt="Nova" className="w-32 h-32 mx-auto my-6 rounded-full shadow-md shadow-black" />
            <h1 className="text-black font-bold text-3xl text-center">Idehen Jefferson<br />(NOVA THE GREAT)</h1>
            <h3 className="mt-6 p-3 text-gray-700 font-bold text-2xl text-center my-2">Full Stack Developer who's passionate about fostering growth and innovation</h3>

            <div>
                <Link to="/about" className="p-4  w-48 mx-auto my-6 bg-black text-white font-bold text-xl px-6 py-2 rounded-full hover:bg-gray-800 hover:text-white">Learn More</Link>
            </div>
            <Footer />
        </div>
    )
}

export default Home