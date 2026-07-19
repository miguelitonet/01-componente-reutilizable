'use client';

import React, { useState } from 'react';
import SearchBar from '@/components/SearchBar';
import { products } from '@/data/products'; 

export default function Productos() {
  const [query, setQuery] = useState<string>('');

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">
          Productos
        </h1>
        <p className="text-gray-500 mt-1">
          Lista de productos disponibles en nuestra tienda.
        </p>
      </header>

      <SearchBar value={query} onChange={setQuery} />

      <div className="mt-8">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <div 
                key={product.id} 
                className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <div className="h-44 w-full relative bg-gray-100">
                  <img 
                    src={product.image} 
                    alt={product.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=500&q=80";
                    }}
                  />
                  <span className="absolute top-2 right-2 bg-blue-600 text-white text-[11px] font-bold px-2 py-0.5 rounded-full">
                    {product.category}
                  </span>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-base text-gray-800 line-clamp-1">
                      {product.title}
                    </h3>
                    <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                      {product.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-gray-100 flex justify-between items-center">
                    <span className="text-xs text-yellow-600 font-bold">
                      ★ {product.rate.rate} <span className="text-gray-400 font-normal">({product.rate.count})</span>
                    </span>
                    <span className="text-lg font-black text-blue-600">
                      ${product.price}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-gray-50 border border-dashed border-gray-300 rounded-2xl">
            <p className="text-gray-400 font-medium text-sm">
              No se encontraron productos que coincidan con "{query}".
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
