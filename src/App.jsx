import { useState } from "react";
import Header from "./Header.jsx";
import AttractionCard from "./AttractionCard.jsx";
import Footer from "./Footer.jsx";

function App() {
  const [trip, setTrip] = useState([]);
  function addToTrip(name) {
    setTrip([...trip, name]);
  }
  return (
    <>
      <Header></Header>
      <main>
        <AttractionCard
          title="The McDowell Sonoran Conservancy"
          image="images/sonoran-preserve.jpg"
          imageAlt="Scenic view of the Sonoran Desert with towering saguaros"
          description="Explore the beauty of the desert at the McDowell Sonoran Preserve, where scenic hiking trails, diverse wildlife, native plants, and stunning vistas await."
          location="23015 N 128th Street, Scottsdale, AZ 85255"
          hours="Daily, from sunrise to sunset."
          cost="Trails are free."
          pets="Yes, dogs allowed on trailheads."
          link="https://mcdowellsonoran.org/"
          onAdd={addToTrip}
          isAdded={trip.includes("The McDowell Sonoran Conservancy")}
        />
        <AttractionCard
          title="Desert Botanical Garden"
          image="images/desert-botanical-garden.jpg"
          imageAlt="Colorful desert plants, cacti and blooming flowers"
          description="This curated outdoor space is home to thousands of desert plants, colorful seasonal blooms, and walking trails that showcase the region's unique natural landscape."
          location="1201 N Galvin Parkway, Phoenix, AZ 85008"
          hours="Daily, from 7am - 10pm."
          cost="$32.95 for adults, $16.95 for kids."
          pets="Dogs allowed for special events."
          link="https://dbg.org/"
          onAdd={addToTrip}
          isAdded={trip.includes("Desert Botanical Garden")}
        />
        <AttractionCard
          title="Tacos Chiwas"
          image="images/taco-chiwas.jpg"
          imageAlt="A platter of tacos with fresh garnish and lime wedges, served with sides of beans and hot sauce"
          description="Savor delicious Chihuahua-style Mexican street food at this Phoenix favorite known for its handmade tortillas, flavorful tacos, and delicious regional specialties."
          location="1028 E Indian School Rd, Phoenix, AZ 85014"
          hours="Mon-Sat, 10am - 9pm. Sunday, 10am-4pm."
          cost="$3.49 per taco, $10 per burrito, $6 per quesadilla."
          pets="Service dogs allowed inside."
          link="https://www.tacoschiwas.com/"
          onAdd={addToTrip}
          isAdded={trip.includes("Tacos Chiwas")}
        />
      </main>
      <section>
        <h2>My Trip</h2>
        <ul>
          {trip.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </section>
      <Footer/>
    </>
  );
}

export default App;
