import { createContext, useContext, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { instance } from "../lib/axios";

const AppContext = createContext();

const AppProvider = ({ children }) => {
    const [departments, setDepartments] = useState([]);
    const [employees, setEmployees] = useState([]);
    const [projects, setProjects] = useState([]);
    const [workons, setWorkons] = useState([]);
    const [searchParams, setSearchParams] = useSearchParams();

    const selectedDepIds = searchParams.getAll("dep");
    const searchTerm = searchParams.get("search") || "";

    const toggleDepParam = (depId) => {
        setSearchParams((prev) => {
            const idStr = String(depId);
            const current = prev.getAll("dep");
            const next = current.includes(idStr)
                ? current.filter((id) => id !== idStr)
                : [...current, idStr];
            prev.delete("dep");
            next.forEach((id) => prev.append("dep", id));
            return prev;
        });
    };

    const updateSearchParam = (key, value) => {
        setSearchParams((prev) => {
            if (value) {
                prev.set(key, value);
            } else {
                prev.delete(key);
            }
            return prev;
        });
    };
    useEffect(() => {
        const fetchAllData = async () => {
            try {
                const [departmentsRes, employeesRes, projectsRes, workonsRes] =
                    await Promise.all([
                        instance.get("/departments"),
                        instance.get("/employees"),
                        instance.get("/projects"),
                        instance.get("/workons")
                    ])
                setDepartments(departmentsRes.data);
                setEmployees(employeesRes.data);
                setProjects(projectsRes.data);
                setWorkons(workonsRes.data);
            } catch (err) {
                console.log(err);
            }
        };
        fetchAllData();
    }, []);

    return (
        <AppContext.Provider
            value={{
                departments,
                setDepartments,
                employees,
                setEmployees,
                projects,
                setProjects,
                workons,
                setWorkons,
                searchParams,
                setSearchParams,
                selectedDepIds,
                searchTerm,
                toggleDepParam,
                updateSearchParam,
            }}
        >
            {children}
        </AppContext.Provider>
    )
}
export const useAppContext = () => {
    return useContext(AppContext);
}
export default AppProvider;