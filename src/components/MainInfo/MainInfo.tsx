interface MainProps {
    icon: string;
    label: string;
    value: string;
}
const Details: React.FC<MainProps> = ({
    icon, label, value
}) => (
    <div className="flex items-center gap-5 relative z-10">
        <div className="w-[38px] h-[38px] bg-white rounded-full flex items-center justify-center">
            <img
             src={icon}
             alt={label}
             className="w-5 h-5 object-contain" />
        </div>
        <div className="flex items-center text-lg">
            <span className="text-[#939CB0] w-[130px] font-normal">{label}</span>
            <span className="text-white ml-2 font-light">{value}</span>
        </div>
    </div>
);
const MainInfo: React.FC = () => {
    return (
        <div className="relative flex-1 bg-[#4F4F4F] p-10 rounded-2xl shadow-2xl shadow-gray-500  overflow-hidden flex flex-col justify-center ">
            <img
             src="/image 1.svg"
              alt="clouds" 
              className="absolute top-0 right-0 w-[460px] opacity-60 z-0 pointer-events-none object-cover"/>
              <div className="space-y-6 relative z-10">
                <Details icon="/thermometer 1.svg" label="Температура" value="20° - ощущается как 17°" />
        <Details icon="/humidity 1.svg" label="Давление" value="765 мм ртутного столба - нормальное" />
        <Details icon="/evaporator 1.svg" label="Осадки" value="Без осадков" />
        <Details icon="/wind 1.svg" label="Ветер" value="3 м/с юго-запад - легкий ветер" />
              </div>
        </div>
    )
}   


export default MainInfo;