import { useContext } from "react";
import { StudentContext } from "./StudentContext";

function FavouriteStudent() {

    const { favourites, removeFavourite } = useContext(StudentContext);

    return (

        <div className="min-h-screen bg-slate-100 p-8">

            <h1 className="text-3xl font-bold text-center text-indigo-800 mb-3">
                Favourite Students ❤️
            </h1>

            <p className="text-center text-gray-500 mb-8">
                Your favourite student list
            </p>

            {favourites.length === 0 ? (

                <div className="bg-white max-w-lg mx-auto p-10 rounded-xl shadow-md text-center">

                    <p className="text-4xl mb-4">💔</p>

                    <h2 className="text-xl font-semibold text-gray-700">
                        No favourite student added yet
                    </h2>

                </div>

            ) : (

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">

                    {favourites.map((student) => (

                        <div
                            key={student.id}
                            className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition text-center"
                        >

                            <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-3xl">❤️</span>
                            </div>

                            <h2 className="text-xl font-bold text-gray-800 mb-2">
                                {student.name}
                            </h2>

                            <p className="text-gray-500 mb-5">
                                Roll Number: {student.id}
                            </p>

                            <button
                                onClick={() => removeFavourite(student.id)}
                                className="bg-red-500 hover:bg-red-700 text-white font-semibold w-full py-2 rounded-lg"
                            >
                                Remove Favourite
                            </button>

                        </div>

                    ))}

                </div>

            )}

        </div>

    );
}

export default FavouriteStudent;