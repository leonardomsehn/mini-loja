import React from 'react'

const SearchArea = () => {
    return (
        <div className="flex flex-row justify-between items-center gap-4 h-10">
            <div className="w-full">
                {/* Input de busca */}
                <input
                    type="text"
                    placeholder="Pesquisar..."
                    className="w-full text-2xl p-5 pl-10 pr-10 rounded-full border border-slate-300 "
                />
            </div>
            <div className="w-10 h-10 bg-slate-950 rounded-full flex items-center justify-center cursor-pointer p-10  dark:bg-white ">
                <i className="fas fa-sliders-h text-white dark:text-slate-950 text-2xl"></i>
            </div>

        </div>
    );
}

export default SearchArea
