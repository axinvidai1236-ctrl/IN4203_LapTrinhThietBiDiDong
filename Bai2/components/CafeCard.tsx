import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Cafe } from '../types';

type Props = {
  cafe: Cafe;
  liked: boolean;
  onToggleLike: () => void;
};

export default function CafeCard({ cafe, liked, onToggleLike }: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.name}>{cafe.name}</Text>
        <Text style={styles.rating}>⭐ {cafe.rating.toFixed(1)}</Text>
      </View>
      <Text style={styles.address}>{cafe.address}</Text>
      <Pressable onPress={onToggleLike} style={[styles.button, liked && styles.buttonLiked]}>
        <Text style={[styles.buttonText, liked && styles.buttonTextLiked]}>
          {liked ? 'Đã thích' : 'Thích'}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 12,
    gap: 6,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    flex: 1,
    marginRight: 8,
  },
  address: {
    color: '#555',
  },
  rating: {
    color: '#8a5a00',
    fontWeight: '600',
  },
  button: {
    marginTop: 8,
    alignSelf: 'flex-start',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#c0392b',
  },
  buttonLiked: {
    backgroundColor: '#c0392b',
  },
  buttonText: {
    color: '#c0392b',
    fontWeight: '600',
  },
  buttonTextLiked: {
    color: '#fff',
  },
});
