import { useState } from "react";
import Button from "../ui/Button";

const initialForm = {
    title: "",
    location: "",
    date: "",
    status: "",
    category: "",
    priority: "",
    summary: "",
    notes: "",
    tags: ""
};

function validate(form) {
    const errors = {};

    if (form.title.trim().length < 3) {
        errors.title = "Enter at least 3 characters.";
    }

    if (!form.location.trim()) {
        errors.location = "Location is needed.";
    }

    if (!form.date) {
        errors.date = "Choose a case date.";
    }

    if (!form.status) {
        errors.status = "Choose a status.";
    }

    if (!form.category) {
        errors.category = "Choose a category.";
    }

    if (!form.priority) {
        errors.priority = "Choose a priority.";
    }

    if (form.summary.trim().length < 10) {
        errors.summary = "Summary must be at least 10 characters.";
    }

    return errors;
}

export default function CaseForm({
    initialCase,
    onSubmit,
    onCancel
}) {
    const [form, setForm] = useState(
        initialCase
            ? {
                ...initialCase,
                tags: initialCase.tags.join(", ")
            }
            : initialForm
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

        const validationErrors = validate(form);

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        onSubmit({
            ...form,
            title: form.title.trim(),
            location: form.location.trim(),
            summary: form.summary.trim(),
            notes: form.notes.trim(),
            tags: form.tags
                .split(",")
                .map((tag) => tag.trim())
                .filter(Boolean)
        });
    }

    return (
        <form
            className="form-grid"
            onSubmit={handleSubmit}
        >
            <label>
                Case title

                <input
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="Case title"
                />

                {errors.title && (
                    <span className="field-error">
                        {errors.title}
                    </span>
                )}
            </label>

            <label>
                Location

                <input
                    name="location"
                    value={form.location}
                    onChange={handleChange}
                    placeholder="City, state"
                />

                {errors.location && (
                    <span className="field-error">
                        {errors.location}
                    </span>
                )}
            </label>

            <label>
                Case date

                <input
                    name="date"
                    type="date"
                    value={form.date}
                    onChange={handleChange}
                />

                {errors.date && (
                    <span className="field-error">
                        {errors.date}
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

                    <option value="Unsolved">
                        Unsolved
                    </option>

                    <option value="Active">
                        Active
                    </option>

                    <option value="Closed">
                        Closed
                    </option>
                </select>

                {errors.status && (
                    <span className="field-error">
                        {errors.status}
                    </span>
                )}
            </label>

            <label>
                Category

                <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                >
                    <option value="">
                        Choose a category
                    </option>

                    <option value="Missing Person">
                        Missing Person
                    </option>

                    <option value="Homicide">
                        Homicide
                    </option>

                    <option value="Conspiracy">
                        Conspiracy
                    </option>

                    <option value="Other">
                        Other
                    </option>
                </select>

                {errors.category && (
                    <span className="field-error">
                        {errors.category}
                    </span>
                )}
            </label>

            <label>
                Priority

                <select
                    name="priority"
                    value={form.priority}
                    onChange={handleChange}
                >
                    <option value="">
                        Choose a priority
                    </option>

                    <option value="Low">
                        Low
                    </option>

                    <option value="Medium">
                        Medium
                    </option>

                    <option value="High">
                        High
                    </option>
                </select>

                {errors.priority && (
                    <span className="field-error">
                        {errors.priority}
                    </span>
                )}
            </label>

            <label>
                Tags

                <input
                    name="tags"
                    value={form.tags}
                    onChange={handleChange}
                    placeholder="timeline, evidence"
                />
            </label>

            <label>
                Summary

                <textarea
                    name="summary"
                    rows="4"
                    value={form.summary}
                    onChange={handleChange}
                    placeholder="Describe the case..."
                />

                {errors.summary && (
                    <span className="field-error">
                        {errors.summary}
                    </span>
                )}
            </label>

            <label>
                Research notes

                <textarea
                    name="notes"
                    rows="5"
                    value={form.notes}
                    onChange={handleChange}
                    placeholder="Research notes..."
                />
            </label>

            <div className="form-actions">
                <Button type="submit">
                    {initialCase
                        ? "Save Changes"
                        : "Add Case"}
                </Button>

                {onCancel && (
                    <Button
                        variant="secondary"
                        onClick={onCancel}
                    >
                        Cancel
                    </Button>
                )}
            </div>
        </form>
    );
}