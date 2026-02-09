import { useEffect, useState } from 'react';
import { fetchProducts } from './Services/api';

interface Product {
    id: string;
    name: string;
    price: number;
    imageUrl: string;
    condition: string;
    description: string;
    category: string;
    isSold: boolean;
}

export default function App() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        try {
            const data = await fetchProducts();
            setProducts(data);
        } catch (error) {
            console.error("Error fetching products:", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
                <p className="text-gray-600 font-medium">Loading ByteBack Store...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100 p-4 md:p-8">
            <h1 className="text-4xl font-extrabold text-center text-gray-900 mb-10 mt-4">
                ByteBack Store
            </h1>

            {/* Product Grid (Replacing FlatList) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
                {products.map((item) => (
                    <div key={item.id} className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
                        <div className="h-56 bg-white p-4">
                            <img 
                                src={item.imageUrl} 
                                alt={item.name}
                                className="w-full h-full object-contain"
                            />
                        </div>
                        
                        <div className="p-5 flex flex-col flex-grow">
                            <h2 className="text-xl font-bold text-gray-800 mb-1">{item.name}</h2>
                            <p className="text-2xl font-semibold text-green-700 mb-2">R {item.price}</p>
                            <p className="text-sm text-gray-500 italic mb-4">{item.condition}</p>
                            
                            {/* Sold Badge/Status */}
                            <div className="mt-auto">
                                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${item.isSold ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'}`}>
                                    {item.isSold ? 'Sold' : 'Available'}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}