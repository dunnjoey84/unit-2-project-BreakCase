import { Link, useNavigate, useParams } from "react-router";
import { useState } from "react";

import Button from "../ui/Button";
import Modal from "../ui/Modal";
import StatusBadge from "../ui/StatusBadge";
import PriorityBadge from "../ui/PriorityBadge";
import CaseForm from "../cases/CaseForm";
import SuspectSection from "../suspects/SuspectSection";

export default function CaseDetailsPage({
    cases,
    onUpdateCase,
    onDeleteCase
}) {
    const { caseId } = useParams();
    const navigate = useNavigate();

    const [isEditing, setIsEditing] =
        useState(false);

    const caseItem = cases.find(
        (item) => String(item.id) === caseId
    );

    if (!caseItem) {
        return (
            <>
                <h1>Not Found</h1>

                <p>
                    BreakCase does not know about this case.
                </p>

                <Link
                    className="button button-primary"
                    to="/cases"
                >
                    Go Back
                </Link>
            </>
        );
    }

    async function handleDelete() {
        const confirmed = window.confirm(
            "Delete this case?"
        );

        if (confirmed) {
            await onDeleteCase(caseItem.id);
            navigate("/cases");
        }
    }

    return (
        <>
            <Link
                className="back-link"
                to="/cases"
            >
                Back
            </Link>

            <div className="detail-header">
                <div>
                    <div className="detail-meta">
                        <StatusBadge
                            status={caseItem.status}
                        />

                        <PriorityBadge
                            priority={caseItem.priority}
                        />

                        <span>
                            {caseItem.category}
                        </span>
                    </div>

                    <h1>{caseItem.title}</h1>

                    <p className="muted">
                        {caseItem.location}
                        {" · "}
                        {caseItem.date}
                    </p>
                </div>

                <div className="detail-actions">
                    <Button
                        onClick={() =>
                            setIsEditing(true)
                        }
                    >
                        Edit
                    </Button>

                    <Button
                        variant="danger"
                        onClick={handleDelete}
                    >
                        Delete
                    </Button>
                </div>
            </div>

            <div className="detail-grid">
                <article className="detail-panel">
                    <h2>Summary</h2>

                    <p>{caseItem.summary}</p>
                </article>

                <article className="detail-panel">
                    <h2>Research Notes</h2>

                    <p>
                        {caseItem.notes ||
                            "No notes yet."}
                    </p>
                </article>

                <article className="detail-panel">
                    <h2>Tags</h2>

                    <div className="tag-list">
                        {caseItem.tags.map((tag) => (
                            <span
                                className="tag"
                                key={tag}
                            >
                                #{tag}
                            </span>
                        ))}
                    </div>
                </article>
            </div>

            <SuspectSection
                caseId={caseItem.id}
            />

            {isEditing && (
                <Modal
                    title="Edit Case"
                    onClose={() =>
                        setIsEditing(false)
                    }
                >
                    <CaseForm
                        initialCase={caseItem}
                        onSubmit={async (
                            updatedCase
                        ) => {
                            await onUpdateCase(
                                updatedCase
                            );
                            setIsEditing(false);
                        }}
                        onCancel={() =>
                            setIsEditing(false)
                        }
                    />
                </Modal>
            )}
        </>
    );
}