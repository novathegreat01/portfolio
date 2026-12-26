import Navbar from "../components/navbar"
import Footer from "../components/footer"

function Home() {
    return (
        <div className="min-h-screen flex flex-col ">
            <Navbar />
            <h1 classN>Home Page</h1>
            <p>This is the home page of the portfolio website.</p>
            <Footer />
        </div>
    )
}

export default Home