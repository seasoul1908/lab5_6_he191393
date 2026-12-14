import { BrowserRouter, Route, Routes } from "react-router-dom";
import CreateEmployee from "./components/CreateEmployee";
import Header from "./components/Header";
import Home from "./components/Home";
import AppProvider from "./provider/AppProvider";

function App() {
    return (
        <AppProvider>
            <BrowserRouter>
                <Header />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/create" element={<CreateEmployee />} />
                </Routes>
            </BrowserRouter>
        </AppProvider>
    )
}

export default App;