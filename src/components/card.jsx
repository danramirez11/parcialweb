const Card = ({image, name, especie}) => {
    return (
        <div>
            <h1>{name}</h1>
            <h3>{especie}</h3>
            <img src={image} alt="" />
        </div>
    )
}

export default Card