export default function Button({
    children,
    variant = "primary",
    type = "button",
    onClick,
    className = "",
    ariaLabel
}) {
    return (
        <button
            className={
                `button button-${variant} ${className}`
            }
            type={type}
            onClick={onClick}
            aria-label={ariaLabel}
        >
            {children}
        </button>
    );
}