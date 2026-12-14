import { useEffect, useState } from "react";

import Button from "../ui/Button";
import Modal from "../ui/Modal";
import SuspectForm from "./SuspectForm";

const API_URL = "http://localhost:8080/api";

export default function SuspectSection({ caseId }) {
    const [suspects, setSuspects] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");
    const [isFormOpen, setIsFormOpen] =
        useState(false);
    const [editingSuspect, setEditingSuspect] =
        useState(null);
    const [suspectToDelete, setSuspectToDelete] =
        useState(null);

    async function loadSuspects() {
        setIsLoading(true);
        setError("");

        try {
            const response = await fetch(
                `${API_URL}/cases/${caseId}/suspects`
            );

            if (!response.ok) {
                throw new Error();
            }

            const suspectData = await response.json();
            setSuspects(suspectData);
        } catch {
            setError(
                "Suspects could not be loaded."
            );
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        loadSuspects();
    }, [caseId]);

    function openAddForm() {
        setEditingSuspect(null);
        setIsFormOpen(true);
    }

    function openEditForm(suspect) {
        setEditingSuspect(suspect);
        setIsFormOpen(true);
    }

    async function handleSubmit(suspect) {
        setError("");

        const isEditing = editingSuspect !== null;

        const url = isEditing
            ? `${API_URL}/suspects/${editingSuspect.id}`
            : `${API_URL}/cases/${caseId}/suspects`;

        const method = isEditing
            ? "PUT"
            : "POST";

        try {
            const response = await fetch(url, {
                method,
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(suspect)
            });

            if (!response.ok) {
                throw new Error();
            }

            const savedSuspect =
                await response.json();

            if (isEditing) {
                setSuspects((currentSuspects) =>
                    currentSuspects.map(
                        (currentSuspect) =>
                            currentSuspect.id ===
                            savedSuspect.id
                                ? savedSuspect
                                : currentSuspect
                    )
                );
            } else {
                setSuspects((currentSuspects) => [
                    ...currentSuspects,
                    savedSuspect
                ]);
            }

            setIsFormOpen(false);
            setEditingSuspect(null);
        } catch {
            setError(
                "The suspect could not be saved."
            );
        }
    }

    async function confirmDelete() {
        setError("");

        try {
            const response = await fetch(
                `${API_URL}/suspects/${suspectToDelete.id}`,
                {
                    method: "DELETE"
                }
            );

            if (!response.ok) {
                throw new Error();
            }

            setSuspects((currentSuspects) =>
                currentSuspects.filter(
                    (suspect) =>
                        suspect.id !==
                        suspectToDelete.id
                )
            );

            setSuspectToDelete(null);
        } catch {
            setError(
                "The suspect could not be deleted."
            );
        }
    }

    return (
        <section className="detail-panel">
            <div className="section-heading">
                <div>
                    <h2>Suspects</h2>

                    <p className="muted">
                        People connected to this case.
                    </p>
                </div>

                <Button onClick={openAddForm}>
                    Add Suspect
                </Button>
            </div>

            {isLoading && (
                <p>Loading suspects...</p>
            )}

            {error && (
                <p className="field-error">
                    {error}
                </p>
            )}

            {!isLoading &&
                suspects.length === 0 && (
                    <p>
                        No suspects have been added.
                    </p>
                )}

            <div className="suspect-list">
                {suspects.map((suspect) => (
                    <article
                        className="suspect-card"
                        key={suspect.id}
                    >
                        <div>
                            <h3>{suspect.name}</h3>

                            <span className="tag">
                                {suspect.status}
                            </span>
                        </div>

                        <p>
                            <strong>
                                Connection:
                            </strong>{" "}
                            {suspect.connectionToCase ||
                                "Unknown"}
                        </p>

                        <p>
                            {suspect.notes ||
                                "No notes yet."}
                        </p>

                        <div className="card-actions">
                            <Button
                                variant="secondary"
                                onClick={() =>
                                    openEditForm(
                                        suspect
                                    )
                                }
                            >
                                Edit
                            </Button>

                            <Button
                                variant="danger"
                                onClick={() =>
                                    setSuspectToDelete(
                                        suspect
                                    )
                                }
                            >
                                Delete
                            </Button>
                        </div>
                    </article>
                ))}
            </div>

            {isFormOpen && (
                <Modal
                    title={
                        editingSuspect
                            ? "Edit Suspect"
                            : "Add Suspect"
                    }
                    onClose={() =>
                        setIsFormOpen(false)
                    }
                >
                    <SuspectForm
                        initialSuspect={
                            editingSuspect
                        }
                        onSubmit={handleSubmit}
                        onCancel={() =>
                            setIsFormOpen(false)
                        }
                    />
                </Modal>
            )}

            {suspectToDelete && (
                <Modal
                    title="Delete Suspect"
                    onClose={() =>
                        setSuspectToDelete(null)
                    }
                >
                    <p>
                        Delete {suspectToDelete.name}?
                    </p>

                    <div className="form-actions">
                        <Button
                            variant="danger"
                            onClick={confirmDelete}
                        >
                            Delete
                        </Button>

                        <Button
                            variant="secondary"
                            onClick={() =>
                                setSuspectToDelete(null)
                            }
                        >
                            Cancel
                        </Button>
                    </div>
                </Modal>
            )}
        </section>
    );
}