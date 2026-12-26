import Navbar from "../components/navbar"
import Footer from "../components/footer"

function About() {
    return (
        <div className="min-h-screen flex flex-col ">
            <Navbar />
            <h1>About Page</h1>
            <p>This is the about page of the portfolio website.</p>
            <Footer />
        </div>
    )
}

export default About