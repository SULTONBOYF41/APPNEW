import { FlatList } from 'react-native';
import { ProductCard } from './ProductCard';

const mockProducts = [
  { id: '1', name: 'Chocolate Cake', price: 10 },
  { id: '2', name: 'Vanilla Cupcake', price: 5 },
];

export function ProductList() {
  return (
    <FlatList
      data={mockProducts}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <ProductCard product={item} />}
      contentContainerStyle={{ padding: 16 }}
    />
  );
}