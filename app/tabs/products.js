import { View, Text } from 'react-native';
import { Header } from '../../components/common';
import { ProductList } from '../../components/product';

export default function Products() {
  return (
    <View style={{ flex: 1 }}>
      <Header title="Products" />
      <ProductList />
    </View>
  );
}