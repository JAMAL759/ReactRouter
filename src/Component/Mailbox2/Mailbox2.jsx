import { useParams } from "react-router"

const newMail = ({mail , func , func2}) => {

    // {_id: 0 , boxOwner: "Jamal" , boxSize: "Small"},

    return (
        <>  


<form onSubmit={func}> 
        <h1> New Mail box</h1>
        
        
        <h3> Enter a boxholder</h3>

        <input  value = {mail.boxOwner} name='boxOwner' placeholder="Boxholder name"  onChange={func2} />
      

        <h3> Enter a boxSize</h3>

        <select value={mail.boxSize} name="boxSize" onChange={func2}> 

            <option value = "Small"> Small </option>
            <option value = "Medium" > medium </option>
            <option value = "Big"> Big </option>


        </select>

<br/>
        <button type="submit">  Submit </button>

        </form>

        
        
        </>
    )
}

export default newMail