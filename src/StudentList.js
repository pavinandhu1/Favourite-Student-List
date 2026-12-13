import { useContext } from "react";
import { StudentContext } from "./StudentContext";

function StudentList() {

    const { favourites, addFavourite } = useContext(StudentContext);

    const students = [
        { id: 101, name: "Arun" },
        { id: 102, name: "Priya" },
        { id: 103, name: "Kumar" },
        { id: 104, name: "Divya" },
        { id: 105, name: "Rahul" },
        { id: 106, name: "Anu" }
    ];

    return (

        <div className="min-h-screen bg-slate-100 p-8">

            <h1 className="text-3xl font-bold text-center text-indigo-800 mb-3">
                Student List
            </h1>

            <p className="text-center text-gray-500 mb-8">
                Select your favourite students
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">

                {students.map((student) => {

                    const isFavourite = favourites.some(
                        (item) => item.id === student.id
                    );

                    return (

                        <div
                            key={student.id}
                            className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition text-center"
                        >

                            <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-3xl">👨‍🎓</span>
                            </div>

                            <h2 className="text-xl font-bold text-gray-800 mb-2">
                                {student.name}
                            </h2>

                            <p className="text-gray-500 mb-5">
                                Roll Number: {student.id}
                            </p>

                            <button
                                onClick={() => addFavourite(student)}
                                disabled={isFavourite}
                                className={`w-full py-2 rounded-lg text-white font-semibold ${
                                    isFavourite
                                    ? "bg-gray-400 cursor-not-allowed"
                                    : "bg-indigo-600 hover:bg-indigo-800"
                                }`}
                            >
                                {isFavourite
                                    ? "Added ❤️"
                                    : "Add to Favourite"}
                            </button>

                        </div>

                    );

                })}

            </div>

        </div>

    );
}

export default StudentList;