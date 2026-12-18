
import './About.css';

function About() {
    return (
        <>
            <div className="about">
                <div className="about-hero">
                    <h1>About FoodieHub</h1>
                    <p>Good Food, Good Mood!</p>
                </div>
                <div className="about-content">

                    <div className="about-image">
                        <img
                            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=700"
                            alt="Delicious food"
                        />
                    </div>

                    <div className="about-text">
                        <h2>Who We Are</h2>

                        <p>
                            Welcome to FoodieHub! We make ordering your
                            favourite food easy, convenient and enjoyable.
                            Discover delicious meals from restaurants
                            around you.
                        </p>

                        <p>
                            From tasty biryanis to delicious pizzas and
                            desserts, we bring your favourite food right
                            to your doorstep.
                        </p>

                        <button>Explore Food</button>
                    </div>

                </div>
                <div className="mission-section">

                    <div className="mission-card">
                        <h2>🎯 Our Mission</h2>
                        <p>
                            To make delicious food accessible to everyone
                            through a simple and convenient ordering experience.
                        </p>
                    </div>

                    <div className="mission-card">
                        <h2>🌟 Our Vision</h2>
                        <p>
                            To become a trusted food ordering platform
                            that connects customers with great restaurants.
                        </p>
                    </div>

                    <div className="mission-card">
                        <h2>❤️ Our Values</h2>
                        <p>
                            Quality, customer satisfaction, convenience
                            and a love for good food.
                        </p>
                    </div>

                </div>

            </div>
        </>
    );
}

export default About;
