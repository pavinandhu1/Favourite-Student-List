import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./Navbar";
import StudentList from "./StudentList";
import FavouriteStudent from "./Favouritestudent";

import StudentProvider from "./StudentContext";

function App() {

    return (

        <StudentProvider>

            <BrowserRouter>

                <Navbar />

                <Routes>

                    <Route path="/" element={<StudentList />} />

                    <Route path="/favourites" element={<FavouriteStudent />} />

                </Routes>

            </BrowserRouter>

        </StudentProvider>

    );
}

export default App;


