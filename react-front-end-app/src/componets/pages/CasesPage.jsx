import { useMemo, useState } from "react";

import CaseCard from "../cases/CaseCard";
import CaseForm from "../cases/CaseForm";
import CaseTable from "../cases/CaseTable";

import Button from "../ui/Button";
import Modal from "../ui/Modal";

export default function CasesPage({
    cases,
    onAddCase,
    onUpdateCase,
    onDeleteCase
}) {
    const [query, setQuery] = useState("");
    const [statusFilter, setStatusFilter] =
        useState("All");
    const [view, setView] = useState("cards");
    const [isFormOpen, setIsFormOpen] =
        useState(false);
    const [editingCase, setEditingCase] =
        useState(null);
    const [caseToDelete, setCaseToDelete] =
        useState(null);

    const filteredCases = useMemo(() => {
        const normalizedQuery =
            query.toLowerCase().trim();

        return cases.filter((caseItem) => {
            const searchableText = [
                caseItem.title,
                caseItem.location,
                caseItem.category,
                ...caseItem.tags
            ].join(" ").toLowerCase();

            const matchesQuery =
                !normalizedQuery ||
                searchableText.includes(
                    normalizedQuery
                );

            const matchesStatus =
                statusFilter === "All" ||
                caseItem.status === statusFilter;

            return matchesQuery && matchesStatus;
        });
    }, [cases, query, statusFilter]);

    function openAddForm() {
        setEditingCase(null);
        setIsFormOpen(true);
    }

    function openEditForm(caseItem) {
        setEditingCase(caseItem);
        setIsFormOpen(true);
    }

    function handleSubmit(caseItem) {
        if (editingCase) {
            onUpdateCase(caseItem);
        } else {
            onAddCase(caseItem);
        }

        setIsFormOpen(false);
        setEditingCase(null);
    }

    function handleDelete(caseId) {
        const selectedCase = cases.find(
            (caseItem) =>
                caseItem.id === caseId
        );

        setCaseToDelete(selectedCase);
    }

    async function confirmDelete() {
        await onDeleteCase(caseToDelete.id);
        setCaseToDelete(null);
    }

    return (
        <>
            <section className="page-heading">
                <div>
                    <span className="eyebrow">
                        Research
                    </span>

                    <h1>My Cases</h1>

                    <p>
                        Search and filter cases,
                        edit or delete, and add new
                        cases when one obsession
                        just is not enough!
                    </p>
                </div>

                <Button onClick={openAddForm}>
                    Add
                </Button>
            </section>

            <section className="toolbar">
                <div className="search-field">
                    <input
                        value={query}
                        onChange={(event) =>
                            setQuery(
                                event.target.value
                            )
                        }
                        placeholder="What are you looking for?"
                    />
                </div>

                <div>
                    <select
                        value={statusFilter}
                        onChange={(event) =>
                            setStatusFilter(
                                event.target.value
                            )
                        }
                    >
                        <option>All</option>
                        <option>Active</option>
                        <option>Unsolved</option>
                        <option>Closed</option>
                    </select>
                </div>

                <div className="view-toggle">
                    <Button
                        variant={
                            view === "cards"
                                ? "primary"
                                : "secondary"
                        }
                        onClick={() =>
                            setView("cards")
                        }
                    >
                        Cards
                    </Button>

                    <Button
                        variant={
                            view === "table"
                                ? "primary"
                                : "secondary"
                        }
                        onClick={() =>
                            setView("table")
                        }
                    >
                        Table
                    </Button>
                </div>
            </section>

            <section>
                {filteredCases.length === 0 ? (
                    <div className="empty-state">
                        <h2>No matches</h2>

                        <p>
                            Try again or add your
                            own case!
                        </p>
                    </div>
                ) : view === "table" ? (
                    <CaseTable
                        cases={filteredCases}
                    />
                ) : (
                    <div className="case-grid">
                        {filteredCases.map(
                            (caseItem) => (
                                <div
                                    key={
                                        caseItem.id
                                    }
                                    className="case-card-wrap"
                                >
                                    <CaseCard
                                        caseItem={
                                            caseItem
                                        }
                                        onDelete={
                                            handleDelete
                                        }
                                    />

                                    <Button
                                        variant="secondary"
                                        onClick={() =>
                                            openEditForm(
                                                caseItem
                                            )
                                        }
                                    >
                                        Edit Case
                                    </Button>
                                </div>
                            )
                        )}
                    </div>
                )}
            </section>

            {isFormOpen && (
                <Modal
                    title={
                        editingCase
                            ? "Edit Case"
                            : "Add Case"
                    }
                    onClose={() =>
                        setIsFormOpen(false)
                    }
                >
                    <CaseForm
                        initialCase={editingCase}
                        onSubmit={handleSubmit}
                        onCancel={() =>
                            setIsFormOpen(false)
                        }
                    />
                </Modal>
            )}

            {caseToDelete && (
                <Modal
                    title="Delete Case"
                    onClose={() =>
                        setCaseToDelete(null)
                    }
                >
                    <p>
                        Delete {caseToDelete.title}?
                    </p>

                    <p className="muted">
                        This will also delete its
                        suspects.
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
                                setCaseToDelete(null)
                            }
                        >
                            Cancel
                        </Button>
                    </div>
                </Modal>
            )}
        </>
    );
}