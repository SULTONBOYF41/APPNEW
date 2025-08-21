import { View, Text } from 'react-native';
import { Header } from '../../components/common';
import { useAuth } from '../../hooks/useAuth';
import { Button } from '../../components/ui';

export default function Profile() {
  const { user, logout } = useAuth();
  return (
    <View style={{ flex: 1 }}>
      <Header title="Profile" />
      <Text style={{ padding: 16 }}>Welcome, {user?.name || 'Guest'}</Text>
      {user && <Button title="Log Out" onPress={() => logout()} />}
    </View>
  );
}