import { Link } from "react-router-dom";

function Navbar() {

    return (
        <nav className="bg-indigo-700 text-white p-5 flex justify-between items-center shadow-md">

            <h1 className="text-xl font-bold">
                Student List
            </h1>

            <div className="flex gap-6 font-semibold">

                <Link to="/" className="hover:text-yellow-300">
                    Students
                </Link>

                <Link to="/favourites" className="hover:text-yellow-300">
                    Favourites ❤️
                </Link>

            </div>

        </nav>
    );
}

export default Navbar;