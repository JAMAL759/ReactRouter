import { useParams } from "react-router"

const PokemonDetails = ({pokemon}) => {

    const params = useParams()
    console.log('params',params)
    console.log('Mails',pokemon)
    const singlePokemon =  pokemon.filter((mail) => {

                                  return   mail._id === Number(params.id)
                                         
                                                                  
                                                  })[0]
    
    console.log(singlePokemon)
    return (
        <>  
        
        {
            
            singlePokemon 
            ?
            <>  
            <h1> Mail Details</h1>
         <p> {singlePokemon.boxOwner}</p>
         <p> { ` Box Size: ${singlePokemon.boxSize}`}</p>
         </>
         :
            <h1> 404 Not Found</h1>

        }
        
        
        
        
        
        </>
    )
}

export default PokemonDetails