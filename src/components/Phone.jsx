import '../css/Phone.css'


const Phone = ({model, brand, price, image}) => {
    return (
        <div className='phone'>
        <img src={image} alt={model} />
        <div className="description">
        <div className="left">
        <p>brand: {brand}</p>
        <p>model: {model}</p>
        </div>
        <div className="right">
        <p> {price} $</p>
        </div>
        </div>
      </div>
    )
}
export default Phone;