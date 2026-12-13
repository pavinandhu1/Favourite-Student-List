import { createContext, useState } from "react";

export const StudentContext = createContext();

function StudentProvider({ children }) {

    const [favourites, setFavourites] = useState([]);

    function addFavourite(student) {

        const alreadyAdded = favourites.find(
            (item) => item.id === student.id
        );

        if (!alreadyAdded) {
            setFavourites([...favourites, student]);
        }
    }

    function removeFavourite(id) {

        const updatedList = favourites.filter(
            (student) => student.id !== id
        );

        setFavourites(updatedList);
    }

    return (
        <StudentContext.Provider
            value={{ favourites, addFavourite, removeFavourite }}
        >
            {children}
        </StudentContext.Provider>
    );
}

export default StudentProvider;