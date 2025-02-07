import { AnchorHTMLAttributes } from "react";
import { useNavigate } from "react-router-dom";

interface DynamicLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
    to: string;
}

const DynamicLink: React.FC<DynamicLinkProps> = ({ to, children, ...props }) => {
    const navigate = useNavigate();

    const handleClick = (event: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
        event.preventDefault(); // Empêche le rechargement de la page
        navigate(to); // Navigue vers la route spécifiée
    };

    return (
        <a href={to} onClick={handleClick} {...props}>
            {children}
        </a>
    );
};

export default DynamicLink;
