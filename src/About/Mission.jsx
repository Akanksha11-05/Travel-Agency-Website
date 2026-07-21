import React from "react";
import AboutCard from "./AboutCard";

const Mission = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <AboutCard
          badge="OUR MISSION"
          title="Creating Meaningful"
          highlight="Travel Experiences"
          description1="At Aventra, our mission is to design personalized journeys that match every traveler's dreams, preferences, and expectations."
          description2="We combine expert planning, trusted services, and local experiences to create seamless vacations."
          buttonText="Explore Our Journey"
          image="https://images.openai.com/static-rsc-4/v7rH4Dm2agB2bYZVho7zugUnZBlixyoODqj7FqUdyZk1mSfNhy2oD7MjQILQmD9oJ6DE8tvaUJmIxZHy_LEleidoXsdWyg0_TxiyWlXoeStlLxlH3hUpjZPnVpgHQar54zonKRF7jSyjy0RZtsZcz1FiK3wGo3ikNqDpInFxyy8Kb8Teim-IYQc37qf5GDDN?purpose=fullsize"
        />

      </div>
    </section>
  );
};

export default Mission;