import React, { useState, useEffect } from 'react';
import Card from '../Card/Card';
import CardSkeleton from '../CardSkeleton/CardSkeleton'; // Importe o componente de esqueleto

const Products = () => {

    // O estado `products` agora é inicializado como um array vazio
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    // O useEffect simula a busca de dados de uma API
    useEffect(() => {
        const fetchProducts = () => {
            // Simule um atraso de 2 segundos para o carregamento
            setTimeout(() => {
                const fetchedProducts = [
                    {
                        id: 1,
                        name: "Camisa Polo",
                        price: 199.00,
                        image: "https://a-static.mlcdn.com.br/1500x1500/camisa-gola-polo-masculina-adulto-lisa-basica-algodao-com-poliester-modelo-slim-lizza-store/lizzatavaresstore/7f56ba50458611ed88154201ac185019/503475871c6c4b3d8358d6ba3245388f.jpeg",
                        rating: 4
                    },
                    {
                        id: 2,
                        name: "Camiseta Básica",
                        price: 99.90,
                        image: "https://images.tcdn.com.br/img/img_prod/475018/camiseta_masculina_basica_lisa_moderna_branca_100_algodao_30_1_5167_1_999d9d132388ce1585f9855f5df870f9_20250814175847.jpg",
                        rating: 3
                    },
                    {
                        id: 3,
                        name: "Jaqueta Jeans",
                        price: 249.90,
                        image: "https://lojasradan.vtexassets.com/arquivos/ids/431607/jaqueta-jeans-masculina-max-denim-11603-azul-10.38570-a.jpg?v=638464435569170000",
                        rating: 4
                    },
                    {
                        id: 4,
                        name: "Tênis Casual",
                        price: 299.00,
                        image: "https://img.irroba.com.br/filters:fill(fff):quality(80)/jacomett/catalog/produtos/398032-c-off-white-conhaque/398032c-off-white-conhaque-2.jpg",
                        rating: 5
                    },
                    {
                        id: 5,
                        name: "Vestido",
                        price: 250.00,
                        image: "https://static.vecteezy.com/ti/fotos-gratis/p1/12194595-vestido-de-noite-bonito-e-elegante-para-mulheres-em-um-fundo-branco-gratis-foto.jpg",
                        rating: 4
                    },
                    {
                        id: 6,
                        name: "Sandálias",
                        price: 89.00,
                        image: "https://img.irroba.com.br/fit-in/600x600/filters:fill(fff):quality(80)/calcadaa/catalog/retro-2021/ref-3171-2.20210209155809.JPG",
                        rating: 5
                    }
                ];
                setProducts(fetchedProducts);
                setIsLoading(false);
            }, 2000); // 2 segundos
        };

        fetchProducts();
    }, []);

    return (
        <div className="products">
            {isLoading ? (
                // Se estiver carregando, renderiza 6 esqueletos
                Array.from({ length: 6 }).map((_, index) => (
                    <CardSkeleton key={index} />
                ))
            ) : (
                // Se o carregamento terminou, renderiza os produtos
                products.map((product) => (
                    <Card
                        key={product.id}
                        name={product.name}
                        price={product.price}
                        image={product.image}
                        rating={product.rating ?? 0}
                    />
                ))
            )}
        </div>
    );
};

export default Products;