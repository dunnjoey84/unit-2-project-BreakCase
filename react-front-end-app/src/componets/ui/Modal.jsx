import { useEffect, useRef } from "react";

import Button from "./Button";

export default function Modal({
    title,
    children,
    onClose
}) {
    const modalRef = useRef(null);

    useEffect(() => {
        modalRef.current?.focus();

        function handleKeyDown(event) {
            if (event.key === "Escape") {
                onClose();
            }
        }

        document.addEventListener(
            "keydown",
            handleKeyDown
        );

        return () => {
            document.removeEventListener(
                "keydown",
                handleKeyDown
            );
        };
    }, [onClose]);

    return (
        <div
            className="modal-backdrop"
            onMouseDown={onClose}
        >
            <section
                className="modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-title"
                tabIndex="-1"
                ref={modalRef}
                onMouseDown={(event) =>
                    event.stopPropagation()
                }
            >
                <div className="modal-header">
                    <h2 id="modal-title">
                        {title}
                    </h2>

                    <Button
                        variant="ghost"
                        ariaLabel="Close modal"
                        onClick={onClose}
                    >
                        X
                    </Button>
                </div>

                {children}
            </section>
        </div>
    );
}