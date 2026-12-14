import { Link } from "react-router";

import Button from "../ui/Button";
import StatusBadge from "../ui/StatusBadge";
import PriorityBadge from "../ui/PriorityBadge";

export default function CaseCard({
    caseItem,
    onDelete
}) {
    return (
        <article className="case-card">
            <div className="case-card-top">
                <StatusBadge
                    status={caseItem.status}
                />

                <PriorityBadge
                    priority={caseItem.priority}
                />

                <span className="case-category">
                    {caseItem.category}
                </span>
            </div>

            <h3>{caseItem.title}</h3>

            <p className="muted">
                {caseItem.location} - {caseItem.date}
            </p>

            <p>{caseItem.summary}</p>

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

            <div className="card-actions">
                <Link
                    className="button button-primary"
                    to={`/cases/${caseItem.id}`}
                >
                    View Case
                </Link>

                <Button
                    variant="danger"
                    onClick={() =>
                        onDelete(caseItem.id)
                    }
                >
                    Delete
                </Button>
            </div>
        </article>
    );
}