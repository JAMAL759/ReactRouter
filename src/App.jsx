import "./App.css"
import { BrowserRouter as Router , Route , Routes } from "react-router";
import NavBar from "./Component/NavBar/NavBar";
import MailBoxes from "./Component/MailBoxes/MailBoxes";
import { use, useState } from "react"; 
import Mailbox1 from "./Component/Mailbox1/Mailbox1";
import Mailbox2 from "./Component/Mailbox2/Mailbox2";
import Mailbox3 from "./Component/Mailbox3/Mailbox3";
import NewMail from "./Component/Mailbox2/Mailbox2";
import MailBoxList from "./Component/MailboxList/MailboxList"
const App = () => {



const mailBok = [
  {_id: 0 , boxOwner: "Jamal" , boxSize: "Small"},
  {_id: 1 , boxOwner: "Sultan" , boxSize: "Medium"},
  {_id: 2 , boxOwner: "Hasan" , boxSize: "Large"}
]




const[Mail , setMail] = useState(mailBok);

const[newMailBox , setNewMailBox] = useState ({
  _id: mailBok.length,
  boxOwner: '',
  boxSize: ''
})

const hanldeChnage = (e) => {
  console.log("Chane handler has run!");
  setNewMailBox({...newMailBox, [e.target.name]: e.target.value});
  console.log(newMailBox);
}

const hanldeSubmit = (event) => {
  event.preventDefault()
  console.log("Form has been submitted");
  setMail(Mail => [ ... Mail , { _id: newMailBox._id, boxOwner: newMailBox.boxOwner , boxSize: newMailBox.boxSize}])
  console.log(Mail)
}


  return (
    <>
<Router>
<NavBar/>
<Routes>

 
<Route path="/" element = {<h1> Home</h1>}/>
<Route path="/mailboxes" element = { <> <br/>   <h1> Mailbox List </h1>  <MailBoxList mails = {Mail}/> </> }/>
<Route path="/new-mailbox" element = {<NewMail mail = {Mail} func={hanldeSubmit} func2={hanldeChnage}/>}/>
<Route path="/mailBox/:id" element = {<Mailbox1 pokemon = {Mail}/>} />

</Routes>




</Router>

    
    
    
    
    </>
  )
};

export default App;

/*

      <>
        <Link to='/'> Home</Link>
        <Link to='/Mailboxes'>  MailBoxes</Link>
        <Link to='/NewMailBoxes'>  New MailBoxe</Link>
        </>

*/