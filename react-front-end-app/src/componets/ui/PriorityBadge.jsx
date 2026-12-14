import "./PriorityBadge.css";

export default function PriorityBadge({ priority }) {
    const priorityClass =
        priority.toLowerCase();

    return (
        <span
            className={`priority-badge priority-${priorityClass}`}
        >
            {priority} Priority
        </span>
    );
}