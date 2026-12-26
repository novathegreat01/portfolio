import Navbar from "../components/navbar";
import Footer from "../components/footer";
import nova from "../assets/nova.jpg";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen flex flex-col ">
      <Navbar />

      <main className="flex flex-1 flex-col items-center justify-center px-3 py-4 md:px-8 md:py-4 lg:flex-row lg:gap-16 lg:px-16">
        <img
          src={nova}
          alt="Nova"
          className="my-4 h-50 w-50 rounded-full border-2 border-gray-300 shadow-md shadow-gray-300 md:my-2 md:h-[clamp(10rem,min(26vw,28vh),15rem)] md:w-[clamp(10rem,min(26vw,28vh),15rem)] lg:order-2 lg:my-0 lg:h-100 lg:w-100"
        />
        <div className="flex w-full max-w-2xl flex-col items-center lg:order-1 lg:items-start">
          <h1 className="m-2 text-center text-3xl font-bold text-black md:m-2 md:text-3xl lg:text-left lg:text-6xl">
            Idehen Jefferson
            <br />
            (NOVA THE GREAT)
          </h1>
          <h3 className="my-1 mt-4 p-3 text-center text-xl font-bold text-gray-700 md:my-1 md:mt-3 md:p-2 md:text-2xl lg:text-left lg:text-4xl">
            Full Stack Developer who's passionate about fostering growth and
            innovation
          </h3>

          <div className="my-6 flex w-full flex-wrap justify-center gap-3 md:my-4 lg:justify-start">
            <Link
              to="/about"
              className="rounded-full bg-black px-6 py-2 text-center text-xl font-bold text-white hover:bg-gray-800"
            >
              Learn More
            </Link>

            <Link
              to="/contact"
              className="rounded-full border border-black px-6 py-2 text-center text-xl font-bold text-black hover:bg-gray-800 hover:text-white"
            >
              Let's Connect
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Home;
