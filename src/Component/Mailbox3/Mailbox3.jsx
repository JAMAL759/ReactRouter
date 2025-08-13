import { useParams } from "react-router"

const PokemonDetails3 = ({pokemon}) => {

    const params = useParams()
    console.log('params',params)
    console.log('pokemon',pokemon)
    const singlePokemon = pokemon[2]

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

export default PokemonDetails3