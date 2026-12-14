import { BrowserRouter, Route, Routes } from "react-router-dom";
import CreateEmployee from "./components/CreateEmployee";
import Header from "./components/Header";
import Home from "./components/Home";
import AppProvider from "./provider/AppProvider";

function App() {
    return (
        <BrowserRouter>
            <AppProvider>
                <Header />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/create" element={<CreateEmployee />} />
                </Routes>
            </AppProvider>
        </BrowserRouter>
    )
}

export default App;