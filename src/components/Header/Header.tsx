

    interface HeaderProps{
    toggleTheme: () => void;
    isDark: boolean;

    }

    const Header: React.FC<HeaderProps> = ({toggleTheme, isDark}) => {
        return(
            <header className="flex flex-wrap items-center justify-between mb-12 gap-4 mt py-6">
                <div className="flex items-center gap-4">
                    <div className="w-15 h-15 bg-blue-500 rounded-full flex items-center justify-center">
                    <img
                    src="/Header logo.svg"
                    alt="iconCloud" />
                </div>
                <h1 className="text-3xl font-bold uppercase text-[#4793FF]">REACT WEATHER</h1>
                </div>

                <div className="flex items-center gap-5">
                    <div onClick={toggleTheme} className="cursor-pointer hover:scale-110 transition active:opacity-70">
                        <img
                        src="/droplet.svg"
                        alt="drIcon" 
                        className={`${!isDark ? 'invert-[0.2]' : ''}` }/>
                    </div>
               <select className="bg-[#DAE9FF] text-black dark:bg-[#4F4F4F] dark:text-white py-2.5 px-5 rounded-xl outline-none cursor-pointer transition-colors shadow-md">
                        <option>Выбрать город</option>
                        <option className="">Санкт-Петербург</option>
                        <option>Москва</option>
                    </select>   
                </div>
            </header>
        )

    }

    export default Header; 
