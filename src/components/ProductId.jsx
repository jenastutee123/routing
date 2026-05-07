import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { products } from '../data/products'

const ProductId = () => {
    const { id } = useParams();
    const product = products.find(p => p.id === parseInt(id));

    if (!product) {
        return (
            <div className="p-8 text-center bg-gray-50 rounded-xl shadow-inner mt-8">
                <h2 className="text-2xl font-bold text-red-600">Product Not Found</h2>
                <p className="mt-4 text-gray-600">The product with ID {id} does not exist.</p>
                <Link to="/products" className="mt-6 inline-block text-indigo-600 hover:text-indigo-500 font-medium">
                    Back to Products
                </Link>
            </div>
        );
    }

    return (
        <div className="p-8 bg-white rounded-2xl shadow-xl border border-gray-100 mt-8 transition-all duration-500 animate-in fade-in slide-in-from-bottom-4">
            <div className="lg:grid lg:grid-cols-2 lg:gap-x-8 items-center">
                <div className="aspect-square rounded-xl overflow-hidden bg-gray-100 shadow-md">
                    <img 
                        src={product.imageSrc} 
                        alt={product.imageAlt} 
                        className="w-full h-full object-center object-cover hover:scale-105 transition-transform duration-500"
                    />
                </div>
                <div className="mt-8 lg:mt-0 lg:pl-8">
                    <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">{product.name}</h2>
                    <p className="mt-2 text-2xl text-indigo-600 font-bold">{product.price}</p>
                    <div className="mt-4 flex items-center">
                        <span className="text-sm text-gray-500">Color:</span>
                        <span className="ml-2 px-3 py-1 bg-gray-100 rounded-full text-sm font-medium text-gray-700">{product.color}</span>
                    </div>
                    <div className="mt-6 border-t border-gray-100 pt-6">
                        <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider">Description</h3>
                        <p className="mt-2 text-gray-600 leading-relaxed">{product.description}</p>
                    </div>
                    <div className="mt-8 flex gap-4">
                        <button className="flex-1 bg-indigo-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200">
                            Add to Cart
                        </button>
                        <Link to="/products" className="flex-1 text-center border border-gray-200 text-gray-600 px-6 py-3 rounded-lg font-bold hover:bg-gray-50 transition-colors">
                            Go Back
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProductId
