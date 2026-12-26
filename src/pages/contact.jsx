import Navbar from "../components/navbar"
import Footer from "../components/footer"

function Contact() {
    return (
        <div className="min-h-screen flex flex-col ">
            <Navbar />
            <h1>Contact Page</h1>
            <p>This is the contact page of the portfolio website.</p>
            <Footer />
        </div>
    )
}

export default Contact