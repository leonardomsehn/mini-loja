import React from 'react'

const Card = ({ name, price, image, rating }) => {
    const safeRating = Math.max(0, Math.min(5, rating));
    return (
        <div className="card">
            <img className="card-img" src={image} alt={name} />

            <div className="card-title">
                <p>{name}</p>
            </div>

            <div className="card-footer">
                <p>R${price.toFixed(2)}</p>

                <div className="card-stars">
                    {Array.from({ length: 5 }, (_, i) => (
                        <i
                            key={i}
                            className={`fa-solid fa-star ${i < safeRating ? 'star-filled' : 'star-empty'}`}
                        ></i>
                    ))}
                </div>
            </div>

            <button className="card-button">
                Adicionar
            </button>
        </div>
    )
}

export default Card
