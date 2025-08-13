import { Link } from "react-router"

const NavBar = () => {


    return (
        <>
        <Link to='/'> Home</Link>
        <Link to='/mailboxes'>  MailBoxes</Link>
        <Link to='/new-mailbox'>  New MailBoxe</Link>
        </>
    )
}


export default NavBar