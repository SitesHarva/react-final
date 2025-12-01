import type {FC} from "react";

type IProps = {
    rating: number;
}

export const StarsRating: FC<IProps> = ({rating}) => {
    const ratingQuery = rating / 2;
    return (
        <div className='StarsRating'>
            {ratingQuery.toFixed(1)}
        </div>
    )
}