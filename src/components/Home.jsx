
import './Home.css';

function Home() {

    return (
        <div className="main">
            <section className="hero">

  <div className="hero-content">
  <h1>Order Your Favourite Food!</h1>
                    <p>Discover the best food around you.</p>
                    <div className="search-box">
                        <input
               type="search"
                            placeholder="Search for food..."
                        />
                        <button>🔍</button>
                    </div>

                    <select defaultValue="">
                        <option value="" disabled>
                            Select your location
                        </option>
                        <option value="Hyderabad">Hyderabad</option>
                        <option value="Kurnool">Kurnool</option>
                        <option value="Bangalore">Bangalore</option>
                        <option value="Chennai">Chennai</option>
                        <option value="Delhi">Delhi</option>
                    </select>
                </div>

                <div className="food-images">
                    <img
                        src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Veggies_new.png"
                        alt="Fresh vegetables"
                    />

                    <img
                        src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Sushi_replace.png"
                        alt="Sushi"
                    />
                </div>

            </section>

            
            <section className="category-section">
                <div className="card">

                    <img
                        src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/ec86a309-9b06-48e2-9adc-35753f06bc0a_Food3BU.png"
                        alt="Food"
                    />

                    <img
                        src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b5c57bbf-df54-4dad-95d1-62e3a7a8424d_IM3BU.png"
                        alt="Indian meals"
                    />

                    <img
                        src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b6d9b7ab-91c7-4f72-9bf2-fcd4ceec3537_DO3BU.png"
                        alt="Dosa"
                    />

                </div>

            </section>

        </div>
    );
}

export default Home;
