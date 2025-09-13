function Greeting({receivedName, price,isAvailable}){
    return(
        <>
        <p>product Name {receivedName}</p>
        <p>price {price}</p>
        <p>{isAvailable===true?"product is in stock":"product is out of stock"}</p>
        </>
    )

}
export default Greeting;