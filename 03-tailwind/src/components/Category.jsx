import React from 'react'

const Category = () => {
    return (
        <div className="grid grid-cols-4 gap-4">
            <div class="flex flex-col items-center">
                <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center cursor-pointer p-10">
                    <img src="" alt="" />
                </div>
                <p className="text-slate-950">Masculino</p>
            </div>
            <div class="flex flex-col items-center">
                <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center cursor-pointer p-10">
                    <img src="" alt="" />
                </div>
                <p className="text-slate-950">Feminino</p>
            </div>
            <div class="flex flex-col items-center">
                <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center cursor-pointer p-10">
                    <img src="" alt="" />
                </div>
                <p className="text-slate-950">Infantil</p>
            </div>
            <div class="flex flex-col items-center">
                <div className="w-10 h-10 bg-slate-200 rounded-full flex cursor-pointer p-10">
                    <img src="" alt="" />
                </div>
                <p className="text-slate-950">Esporte</p>
            </div>
        </div>
    )
}

export default Category
