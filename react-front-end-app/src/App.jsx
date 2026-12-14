import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router";

import Header from "./componets/layout/Header";
import Footer from "./componets/layout/Footer";

import HomePage from "./componets/pages/HomePage";
import CasesPage from "./componets/pages/CasesPage";
import CaseDetailsPage from "./componets/pages/CaseDetailsPage";
import AboutPage from "./componets/pages/AboutPage";

import Button from "./componets/ui/Button";

import "./App.css";

const API_URL = "http://localhost:8080/api/cases";

export default function App() {
    const [cases, setCases] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [loadError, setLoadError] = useState("");
    const [actionError, setActionError] = useState("");

    async function loadCases() {
        setIsLoading(true);
        setLoadError("");

        try {
            const response = await fetch(API_URL);

            if (!response.ok) {
                throw new Error(
                    "The case database could not be reached."
                );
            }

            const caseData = await response.json();
            setCases(caseData);
        } catch {
            setLoadError(
                "Cases could not be loaded. Make sure the backend is running."
            );
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        loadCases();
    }, []);

    async function addCase(newCase) {
        setActionError("");

        try {
            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(newCase)
            });

            if (!response.ok) {
                throw new Error();
            }

            const savedCase = await response.json();

            setCases((currentCases) => [
                savedCase,
                ...currentCases
            ]);
        } catch {
            setActionError(
                "The case could not be added. Please try again."
            );
        }
    }

    async function updateCase(updatedCase) {
        setActionError("");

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
                throw new Error();
            }

            const savedCase = await response.json();

            setCases((currentCases) =>
                currentCases.map((caseItem) =>
                    caseItem.id === savedCase.id
                        ? savedCase
                        : caseItem
                )
            );
        } catch {
            setActionError(
                "The case could not be updated. Please try again."
            );
        }
    }

    async function deleteCase(caseId) {
        setActionError("");

        try {
            const response = await fetch(
                `${API_URL}/${caseId}`,
                {
                    method: "DELETE"
                }
            );

            if (!response.ok) {
                throw new Error();
            }

            setCases((currentCases) =>
                currentCases.filter(
                    (caseItem) =>
                        caseItem.id !== caseId
                )
            );
        } catch {
            setActionError(
                "The case could not be deleted. Please try again."
            );
        }
    }

    return (
        <div className="app">
            <Header />

            <main className="site-main">
                {isLoading && (
                    <p>Loading cases...</p>
                )}

                {!isLoading && loadError && (
                    <div className="empty-state">
                        <h2>Unable to load cases</h2>

                        <p>{loadError}</p>

                        <Button onClick={loadCases}>
                            Try Again
                        </Button>
                    </div>
                )}

                {!isLoading && !loadError && (
                    <>
                        {actionError && (
                            <div className="empty-state">
                                <p>{actionError}</p>
                            </div>
                        )}

                        <Routes>
                            <Route
                                path="/"
                                element={
                                    <HomePage
                                        cases={cases}
                                    />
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
                                    <Navigate
                                        to="/"
                                        replace
                                    />
                                }
                            />
                        </Routes>
                    </>
                )}
            </main>

            <Footer />
        </div>
    );
}