import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

const StarRating = ({ rating }) => {
  const total = 5;

  return (
    <div className="stars">
      {[...Array(total)].map((_, i) => {
        const value = i + 1;
        if (rating >= value) return <FaStar key={i} />;
        if (rating >= value - 0.5) return <FaStarHalfAlt key={i} />;
        return <FaRegStar key={i} />;
      })}
    </div>
  );
};

export default StarRating;
