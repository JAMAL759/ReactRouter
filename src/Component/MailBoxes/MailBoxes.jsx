import { Link } from "react-router";
import { useParams } from "react-router";

const MailBoxes = () => {
const params = useParams();

    return (
        <>
        
        <Link to= {`/MailBox/${params._id}`}> MailBox 1 </Link>
        <Link to="/MailBox2"> MailBox 2 </Link>
        <Link to="/MailBox3"> MailBox 3 </Link>
        
        </>
    )
}

export default MailBoxes