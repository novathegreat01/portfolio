import Navbar from "../components/navbar"
import Footer from "../components/footer"
import { FaCode, FaGraduationCap, FaLightbulb } from "react-icons/fa"

function About() {
    return (
        <div className="min-h-screen flex flex-col ">
            <Navbar />
            <main className="mx-auto grid w-full max-w-6xl flex-1 content-center gap-8 px-4 py-8 md:grid-cols-2 md:gap-10 md:px-8">
                <section className="space-y-2">
                    <h1 className="mt-3 text-center text-3xl font-bold md:text-left mx-2">About me</h1>
                    <p className="my-2 p-4 text-left text-lg font-bold text-gray-700 md:text-left">I am Idehen Jefferson (NOVA THE GREAT), a Computer Science student at the University of Benin and a Full-Stack Developer who's passionate about fostering growth and innovation.</p>

                    <p className="p-4 text-left  text-lg font-bold text-gray-700 md:text-left">I enjoy turning ideas into digital products, solving real world problems, and writing clean codes that delivers a great experience for users.</p>
                </section>

                <aside className="rounded-3xl my-3 border border-gray-300 shadow shadow-md shadow-gray-300 p-5 sm:p-6 mx-auto">
                    <h2 className="text-2xl font-bold">Quick profile</h2>
                    <dl className="mt-4 grid gap-4">
                        <div className="flex items-start gap-3">
                            <FaCode className="mt-1 shrink-0 text-lg text-gray-700" aria-hidden="true" />
                            <div>
                                <dt className="font-bold text-gray-900">Role</dt>
                                <dd className="text-gray-700">Full-Stack Developer</dd>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <FaGraduationCap className="mt-1 shrink-0 text-lg text-gray-700" aria-hidden="true" />
                            <div>
                                <dt className="font-bold text-gray-900">Education</dt>
                                <dd className="text-gray-700">Computer Science student at the University of Benin</dd>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <FaLightbulb className="mt-1 shrink-0 text-lg text-gray-700" aria-hidden="true" />
                            <div>
                                <dt className="font-bold text-gray-900">Focus</dt>
                                <dd className="text-gray-700">Building useful digital products and solving real-world problems.</dd>
                            </div>
                        </div>
                    </dl>
                </aside>
            </main>
            <Footer />
        </div>
    )
}

export default About