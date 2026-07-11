import "./Statistics.css";
import StatCard from "./StatCard";

import {
    FaUsers,
    FaShoppingBag,
    FaRupeeSign,
    FaStar,
} from "react-icons/fa";

function Statistics() {

    const stats = [

        {
            id: 1,
            icon: <FaUsers />,
            value: 50000,
            suffix: "+",
            label: "Happy Users"
        },

        {
            id: 2,
            icon: <FaShoppingBag />,
            value: 1000000,
            suffix: "+",
            label: "Products Compared"
        },

        {
            id: 3,
            icon: <FaRupeeSign />,
            value: 2,
            suffix: " Cr+",
            label: "Money Saved"
        },

        {
            id: 4,
            icon: <FaStar />,
            value: 4.9,
            decimals: 1,
            label: "Average Rating"
        }

    ];

    return (
        <section className="statistics">

            <div className="statistics-container">

                <div className="statistics-header">

                    <span className="statistics-badge">
                        📊 Live Statistics
                    </span>

                    <h2>
                        Trusted by Thousands of Smart Shoppers
                    </h2>

                    <p>
                        ShopTalk AI helps users compare prices across multiple shopping platforms and save money every day.
                    </p>

                </div>

                <div className="statistics-grid">

                    {stats.map((stat) => (
                        <StatCard

                            key={stat.id}

                            icon={stat.icon}

                            value={stat.value}

                            suffix={stat.suffix}

                            prefix={stat.prefix}

                            decimals={stat.decimals}

                            label={stat.label}

                        />
                    ))}

                </div>

            </div>

        </section>
    );
}

export default Statistics;