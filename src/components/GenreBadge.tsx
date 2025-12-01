import type {FC} from "react";

interface IProps {
    name: string;
    onClick?: () => void;
    isActive?: boolean;
}

export const GenreBadge: FC<IProps> = ({name, onClick, isActive = false}) => {
    const activeClass = isActive ? 'active' : '';

    return (
        <span className={`GenreBadge ${activeClass}`} onClick={onClick}>
            {name}
        </span>
    )
}