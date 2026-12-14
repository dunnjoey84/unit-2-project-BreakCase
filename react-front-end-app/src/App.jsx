import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router";

import Header from "./componets/layout/Header";
import Footer from "./componets/layout/Footer";

import HomePage from "./componets/pages/HomePage";
import CasesPage from "./componets/pages/CasesPage";
import CaseDetailsPage from "./componets/pages/CaseDetailsPage";
import AboutPage from "./componets/pages/AboutPage";

import "./App.css";

const API_URL = "http://localhost:8080/api/cases";

export default function App() {
    const [cases, setCases] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadCases() {
            try {
                const response = await fetch(API_URL);

                if (!response.ok) {
                    throw new Error("Cases could not be loaded.");
                }

                const caseData = await response.json();
                setCases(caseData);
            } catch (error) {
                setError(error.message);
            } finally {
                setIsLoading(false);
            }
        }

        loadCases();
    }, []);

    async function addCase(newCase) {
        try {
            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(newCase)
            });

            if (!response.ok) {
                throw new Error("Case could not be added.");
            }

            const savedCase = await response.json();

            setCases((currentCases) => [
                savedCase,
                ...currentCases
            ]);
        } catch (error) {
            setError(error.message);
        }
    }

    async function updateCase(updatedCase) {
        try {
            const response = await fetch(
                `${API_URL}/${updatedCase.id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(updatedCase)
                }
            );

            if (!response.ok) {
                throw new Error("Case could not be updated.");
            }

            const savedCase = await response.json();

            setCases((currentCases) =>
                currentCases.map((caseItem) =>
                    caseItem.id === savedCase.id
                        ? savedCase
                        : caseItem
                )
            );
        } catch (error) {
            setError(error.message);
        }
    }

    async function deleteCase(caseId) {
        try {
            const response = await fetch(
                `${API_URL}/${caseId}`,
                {
                    method: "DELETE"
                }
            );

            if (!response.ok) {
                throw new Error("Case could not be deleted.");
            }

            setCases((currentCases) =>
                currentCases.filter(
                    (caseItem) => caseItem.id !== caseId
                )
            );
        } catch (error) {
            setError(error.message);
        }
    }

    return (
        <div className="app">
            <Header />

            <main className="site-main">
                {isLoading && <p>Loading cases...</p>}

                {error && (
                    <p className="field-error">
                        {error}
                    </p>
                )}

                {!isLoading && (
                    <Routes>
                        <Route
                            path="/"
                            element={
                                <HomePage cases={cases} />
                            }
                        />

                        <Route
                            path="/cases"
                            element={
                                <CasesPage
                                    cases={cases}
                                    onAddCase={addCase}
                                    onUpdateCase={updateCase}
                                    onDeleteCase={deleteCase}
                                />
                            }
                        />

                        <Route
                            path="/cases/:caseId"
                            element={
                                <CaseDetailsPage
                                    cases={cases}
                                    onUpdateCase={updateCase}
                                    onDeleteCase={deleteCase}
                                />
                            }
                        />

                        <Route
                            path="/about"
                            element={<AboutPage />}
                        />

                        <Route
                            path="*"
                            element={
                                <Navigate to="/" replace />
                            }
                        />
                    </Routes>
                )}
            </main>

            <Footer />
        </div>
    );
}