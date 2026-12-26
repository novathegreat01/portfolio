function Footer() {
    return (
        <footer className="mt-auto flex justify-between  border-t-1 border-gray-200 font-semibold text-sm md:text-lg lg:text-xl text-black py-4 px-6 text-center">
            <p>&copy; {new Date().getFullYear()} Idehen Jefferson </p>
            <p>All rights reserved.</p>
        </footer>
    );
}

export default Footer;
