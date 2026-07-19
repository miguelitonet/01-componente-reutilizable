// Search bar de la tarea usada en productos/page.tsx
import React from 'react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="w-full max-w-md mx-auto m-4 flex flex-col gap-1">
      <label className="text-sm font-bold text-gray-700 ml-1">
        Buscar Producto
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)} 
        placeholder="Escribe el nombre del producto..."
        className="w-full px-4 py-2 border border-gray-300 rounded-xl shadow-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
      />
    </div>
  );
}