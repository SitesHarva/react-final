import {type FC, useState} from "react";

interface IProps {
    onSearch: (query: string) => void;
}

export const SearchForm:FC<IProps> = ({onSearch}) => {
    const [query, setQuery] = useState('');

    const handleSubmit = (e: React.FormEvent)=> {
        e.preventDefault();
        onSearch(query.trim());;
    }

    return (
        <form className='Search-Form' onSubmit={handleSubmit}>
            <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={'пошук за назвою'}
            />
            <button type="submit">пошук</button>
        </form>
    )
}