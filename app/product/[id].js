import { View, Text } from 'react-native';
import { useRouter, useSearchParams } from 'expo-router';
import { Header } from '../../components/common';

export default function ProductDetail() {
  const { id } = useSearchParams();
  return (
    <View style={{ flex: 1 }}>
      <Header title="Product Detail" />
      <Text style={{ padding: 16 }}>Product ID: {id}</Text>
    </View>
  );
}