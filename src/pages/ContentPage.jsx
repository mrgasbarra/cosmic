import { useLoaderData } from 'react-router-dom'

export default function ContentPage() {
    const cosmos = useLoaderData()

    return (
        <div className="contentpage">
            <h3>{cosmos.name}</h3>
            <p>{cosmos.details}</p>
        </div>
    )
}

export const contentLoader = async ({ params }) => {
    const { id } = params

    const res = await fetch("http://localhost:4003/cosmos/" + id)

    if(!res.ok){
        throw Error('Could not find the information you are looking for')
    }

    return res.json()   
}

