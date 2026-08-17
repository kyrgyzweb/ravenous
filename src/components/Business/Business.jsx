import './Business.css';
import restaurantImage from '../../assets/restaurant.jpg';

function Business() {
    const title = '';
    return (
        <article className="Business">

            <img 
                src={restaurantImage} 
                alt="Restaurant" 
            />
            <h1>{title ? title : 'Restaurant'}</h1>
            <p>Address: 123 Manas Ave</p>
            <p>City: Bishkek</p>
            <p>Illinois</p>
            <p>60625</p>
            <p>Restaurant</p>
            <p>5 star</p>
            <p>1k reviews</p>

        </article>
    )
}

export default Business;