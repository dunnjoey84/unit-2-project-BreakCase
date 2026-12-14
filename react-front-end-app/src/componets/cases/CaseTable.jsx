import { Link } from "react-router";

import StatusBadge from "../ui/StatusBadge";
import PriorityBadge from "../ui/PriorityBadge";

export default function CaseTable({ cases }) {
    return (
        <div className="table-wrapper">
            <table>
                <thead>
                    <tr>
                        <th>Case</th>
                        <th>Location</th>
                        <th>Date</th>
                        <th>Status</th>
                        <th>Priority</th>
                    </tr>
                </thead>

                <tbody>
                    {cases.map((caseItem) => (
                        <tr key={caseItem.id}>
                            <td>
                                <Link
                                    className="table-link"
                                    to={`/cases/${caseItem.id}`}
                                >
                                    {caseItem.title}
                                </Link>
                            </td>

                            <td>
                                {caseItem.location}
                            </td>

                            <td>
                                {caseItem.date}
                            </td>

                            <td>
                                <StatusBadge
                                    status={caseItem.status}
                                />
                            </td>

                            <td>
                                <PriorityBadge
                                    priority={caseItem.priority}
                                />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}