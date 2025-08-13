// src/components/PokemonList/PokemonList.jsx
import { Link } from "react-router"
const MailBoxList = (props) => {
    return (
        <>
            <ul>
                {props.mails.map((curretnMail) => (
                    <li key={curretnMail._id}>
                        <Link to={`/mailBox/${curretnMail._id}`}>
                            { `MailBox ${curretnMail._id + 1}`}
                        </Link>
                    </li>
                ))}
            </ul>
        </>
    )
}

export default MailBoxList