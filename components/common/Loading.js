import { View, ActivityIndicator } from 'react-native';
import { colors } from '../../constants/colors';

export function Loading() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <ActivityIndicator size="large" color={colors.primary} />
    </View>
  );
}