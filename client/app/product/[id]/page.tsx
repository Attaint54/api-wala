'use client';

import { useState, useEffect, use } from 'react';
import axiosInstance from '@/utils/axiosInstance';
import Link from 'next/link';

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
}

export default function ProductDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await axiosInstance.get(`/products/${id}`);
        setProduct(response.data);
      } catch (err: any) {
        setError('Failed to fetch product details. It may not exist.');
      } finally {
        setLoading(false);
      }
    };
    
    if (id) {
      fetchProduct();
    }
  }, [id]);

  if (loading) {
    return <div className="text-center py-20 text-xl">Loading product details...</div>;
  }

  if (error || !product) {
    return (
      <div className="text-center py-20">
        <div className="text-red-500 text-xl mb-4">{error || 'Product not found'}</div>
        <Link href="/" className="text-indigo-600 hover:underline">Return to Home</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="md:flex">
        <div className="md:w-1/2 bg-gray-200">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover min-h-[300px]"
            onError={(e: any) => { e.target.src = 'https://via.placeholder.com/600x400?text=No+Image'; }}
          />
        </div>
        <div className="p-8 md:w-1/2 flex flex-col">
          <div className="flex justify-between items-start mb-4">
            <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
            <span className="text-2xl font-bold text-indigo-600">${product.price.toFixed(2)}</span>
          </div>
          
          <div className="prose text-gray-600 mb-8 flex-1">
            <h3 className="text-lg font-medium text-gray-900 mb-2">Description</h3>
            <p className="whitespace-pre-wrap">{product.description || 'No description available for this product.'}</p>
          </div>
          
          <div className="mt-auto space-x-4 border-t border-gray-100 pt-6">
            <Link 
              href={`/edit-product/${product.id}`} 
              className="inline-block bg-orange-500 text-white px-6 py-2 rounded-md hover:bg-orange-600 transition"
            >
              Edit Product
            </Link>
            <Link 
              href="/" 
              className="inline-block bg-gray-200 text-gray-800 px-6 py-2 rounded-md hover:bg-gray-300 transition"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
