import { View, Text } from 'react-native';
import { Header } from '../../components/common';
import { useCart } from '../../hooks/useCart';

export default function Cart() {
  const { cart } = useCart();
  return (
    <View style={{ flex: 1 }}>
      <Header title="Cart" />
      <Text style={{ padding: 16 }}>Items in cart: {cart.length}</Text>
    </View>
  );
}