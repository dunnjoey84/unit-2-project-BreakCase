import { useState } from "react";

import Button from "../ui/Button";

const emptyForm = {
    name: "",
    status: "",
    connectionToCase: "",
    notes: ""
};

export default function SuspectForm({
    initialSuspect,
    onSubmit,
    onCancel
}) {
    const [form, setForm] = useState(
        initialSuspect || emptyForm
    );

    const [errors, setErrors] = useState({});

    function handleChange(event) {
        const { name, value } = event.target;

        setForm((current) => ({
            ...current,
            [name]: value
        }));

        if (errors[name]) {
            setErrors((current) => ({
                ...current,
                [name]: ""
            }));
        }
    }

    function handleSubmit(event) {
        event.preventDefault();

        const validationErrors = {};

        if (!form.name.trim()) {
            validationErrors.name =
                "Suspect name is required.";
        }

        if (!form.status) {
            validationErrors.status =
                "Choose a suspect status.";
        }

        if (
            Object.keys(validationErrors).length > 0
        ) {
            setErrors(validationErrors);
            return;
        }

        onSubmit({
            ...form,
            name: form.name.trim(),
            connectionToCase:
                form.connectionToCase.trim(),
            notes: form.notes.trim()
        });
    }

    return (
        <form
            className="form-grid"
            onSubmit={handleSubmit}
        >
            <label>
                Suspect name

                <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Full name"
                />

                {errors.name && (
                    <span className="field-error">
                        {errors.name}
                    </span>
                )}
            </label>

            <label>
                Status

                <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                >
                    <option value="">
                        Choose a status
                    </option>

                    <option value="Person of Interest">
                        Person of Interest
                    </option>

                    <option value="Primary Suspect">
                        Primary Suspect
                    </option>

                    <option value="Cleared">
                        Cleared
                    </option>
                </select>

                {errors.status && (
                    <span className="field-error">
                        {errors.status}
                    </span>
                )}
            </label>

            <label>
                Connection to case

                <input
                    name="connectionToCase"
                    value={form.connectionToCase}
                    onChange={handleChange}
                    placeholder="How are they connected?"
                />
            </label>

            <label>
                Notes

                <textarea
                    name="notes"
                    rows="5"
                    value={form.notes}
                    onChange={handleChange}
                    placeholder="Suspect notes..."
                />
            </label>

            <div className="form-actions">
                <Button type="submit">
                    {initialSuspect
                        ? "Save Changes"
                        : "Add Suspect"}
                </Button>

                <Button
                    variant="secondary"
                    onClick={onCancel}
                >
                    Cancel
                </Button>
            </div>
        </form>
    );
}