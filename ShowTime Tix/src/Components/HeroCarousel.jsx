import banner from '../assets/CINEMA FESTIVAL Brand new releases.jpg';

const HeroCarousel = () => {
  return (
    <div className=" h-20px overflow-hidden">
      <img 
        src={banner} 
        alt="Hero Banner" 
        className="mx-auto w-[85%] h-80 object-cover rounded-lg shadow-lg"
      />
    </div>
  );
};

export default HeroCarousel;
