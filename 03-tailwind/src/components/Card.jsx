import React from 'react'

const Card = ({ name, price, image, rating }) => {
    const safeRating = Math.max(0, Math.min(5, rating));
    return (
        <div className="flex flex-col justify-between items-start bg-white border text-slate-950 rounded-3xl w-full h-98 p-4 gap-4 font-inter">

            <img className="w-full h-64 object-contain rounded-2xl" src={image} alt={name} />

            <div className="flex flex-col justify-between items-center">
                <p className="text-3xl">{name}</p>
            </div>

            <div className="flex flex-row justify-between items-center text-md w-full">
                <p>R${price.toFixed(2)}</p>

                <div className="flex flex-row gap-1 text-amber-400">
                    {Array.from({ length: 5 }, (_, i) => (
                        <i
                            key={i}
                            className={`fa-solid fa-star ${i < safeRating ? '' : 'text-gray-300'}`}
                        ></i>
                    ))}
                </div>

            </div>

            <button className="w-full bg-slate-200 hover:bg-slate-950 text-slate-950 hover:text-slate-200 rounded-2xl text-2xl p-4 font-semibold transition-colors duration-300 ease-in-out">
                Adicionar
            </button>


        </div>
    )
}

export default Card
