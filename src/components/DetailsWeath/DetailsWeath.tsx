const DetailsWeath: React.FC = () => {
  return (
    <div className="w-[400px] bg-white text-black dark:bg-[#4F4F4F] dark:text-white rounded-2xl p-6 shadow-[0_0_20px_rgba(0,0,0,0.1)] dark:shadow-gray-500 transition-colors duration-300">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-8xl text-[#4793FF] font-normal">20°</h1>
       
          <p className="text-4xl mt-2">Сегодня</p> 
        </div>
        <img
          src="/sun.png"
          alt="sun-icon" 
          className="w-[130px]"
        />
      </div>
      
      <div className="mt-6 text-2xl text-[#939CB0]">
        <p>Время: 21:54</p>
        <p>Город: Санкт-Петербург</p>
      </div>
    </div>
  );
};

export default DetailsWeath;