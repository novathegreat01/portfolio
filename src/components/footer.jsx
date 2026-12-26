function Footer() {
    return (
        <footer className="mt-auto flex justify-between border border-t border-black font-bold md:text-lg lg:text-xl text-black py-4 px-6 text-center">
            <p>&copy; {new Date().getFullYear()} Idehen Jefferson </p>
            <p>All rights reserved.</p>
        </footer>
    );
}

export default Footer;