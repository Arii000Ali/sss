interface Day {
  day: string;
  date: string;
  icon: string;
  temp: string;
  night: string;
  desc: string;
}
const days: Day[] = [
  {
    day: "Сегодня",
    date: "28 авг",
    icon: "/wheater 1.svg",
    temp: "+18°",
    night: "+15°",
    desc: "Облачно",
  },
  {
    day: "Завтра",
    date: "29 авг",
    icon: "/wheater 2.svg",
    temp: "+15°",
    night: "+10°",
    desc: "Небольшой дождь",
  },
  {
    day: "Пн",
    date: "30 авг",
    icon: "/wheater 1.svg",
    temp: "+18°",
    night: "+15°",
    desc: "Ясно",
  },
  {
    day: "Вт",
    date: "31 авг",
    icon: "/wheater 1.svg",
    temp: "+18°",
    night: "+15°",
    desc: "Облачно",
  },
  {
    day: "Ср",
    date: "1 сен",
    icon: "/wheater 1.svg",
    temp: "+18°",
    night: "+15°",
    desc: "Облачно",
  },
  {
    day: "Чт",
    date: "2 сен",
    icon: "/wheater 1.svg",
    temp: "+18°",
    night: "+15°",
    desc: "Облачно",
  },
  {
    day: "Пт",
    date: "3 сен",
    icon: "/wheater 1.svg",
    temp: "+18°",
    night: "+15°",
    desc: "Облачно",
  },
];

const CardsDay: React.FC = () => {
  return (
    <div className="mt-12 w-full">
      <div className="flex justify-between items-center mb-5">
        <div className="flex gap-4">
          <button className="bg-[#4793FF] text-white px-5 py-2 rounded-[5px] shadow-lg hover:brightness-110 transition">
            На неделю
          </button>
          <button className="bg-[#4F4F4F] text-white px-5 py-2 rounded-[5px] opacity-80 ">
            На месяц
          </button>
          <button className="bg-[#4F4F4F] text-white px-5 py-2 rounded-[5px] opacity-80 ">
            На 10 дней
          </button>
        </div>

        <button className="bg-[#4F4F4F] text-white px-7 py-2 rounded-[5px] opacity-80 hover:text-red-400 transition">
          Отменить
        </button>
      </div>

      <div className="bg-[#4F4F4F] backdrop-blur-sm rounded-[20px] p-5 shadow-2xl shadow-gray-500 ">
        <div className="flex gap-5 justify-between">
          {days.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#2E3035] p-4 rounded-xl flex flex-col items-start flex-1 "
            >
              <div className="text-lg font-medium text-white mb-1">
                {item.day}
              </div>
              <div className="text-[#9399A2] text-sm mb-4">{item.date}</div>

              <img
                src={item.icon}
                alt="weather"
                className="w-12 h-12 mb-4 object-contain"
              />

              <div className="text-xl font-bold text-white">{item.temp}</div>
              <div className="text-[#9399A2] text-sm mb-3">{item.night}</div>
              <div className="text-[#9399A2] text-[12px] leading-tight uppercase tracking-tighter">
                {item.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CardsDay;
