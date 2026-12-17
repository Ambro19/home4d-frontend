import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Switch,
} from 'react-native';
import { useSessionStore } from '../store/sessionStore';
import { IntensityPicker } from '../components/IntensityPicker';
import { colors, spacing, radius } from '../constants/theme';
import { mockMovies } from '../utils/mockData';

export function HomeScreen({ onStart }: { onStart?: () => void }) {
  const {
    intensity,
    setIntensity,
    room,
    waterEnabled,
    toggleWater,
    strobeEnabled,
    toggleStrobe,
  } = useSessionStore();

  return (
    <ScrollView
      style={s.root}
      contentContainerStyle={{ padding: spacing.md, paddingBottom: 40 }}
    >
      <Text style={s.greet}>Ready for movie night?</Text>
      <Text style={s.sub}>Your room is synced. Pick a timeline.</Text>

      <View style={s.hero}>
        <Text style={s.tag}>FEATURED - FULL 4D</Text>
        <Text style={s.title}>Storm Chase</Text>
        <Text style={s.meta}>Wind - Lights - Bass - Mist | 4.8 stars</Text>
        <TouchableOpacity style={s.play} onPress={onStart}>
          <Text style={s.playText}>START 4D EXPERIENCE</Text>
        </TouchableOpacity>
      </View>

      <Text style={s.label}>Intensity</Text>
      <IntensityPicker value={intensity} onChange={setIntensity} />

      <Text style={s.label}>Your Room - {room.name}</Text>
      {room.devices.map((d) => (
        <View key={d.id} style={s.row2}>
          <Text style={s.rowText}>{d.name}</Text>
          <View style={s.statusRow}>
            <View
              style={[
                s.dot,
                { backgroundColor: d.isConnected ? colors.green : colors.muted },
              ]}
            />
            <Text
              style={[
                s.status,
                { color: d.isConnected ? colors.green : colors.muted },
              ]}
            >
              {d.isConnected ? 'Connected' : 'Not connected'}
            </Text>
          </View>
        </View>
      ))}

      <View style={s.safety}>
        <View style={s.row2}>
          <Text style={s.rowText}>Water / Mist</Text>
          <Switch value={waterEnabled} onValueChange={toggleWater} />
        </View>
        <View style={s.row2}>
          <Text style={s.rowText}>No Strobe (photosensitive safe)</Text>
          <Switch value={strobeEnabled} onValueChange={toggleStrobe} />
        </View>
      </View>

      <Text style={s.label}>Continue Watching</Text>
      {mockMovies.map((m) => (
        <View key={m.id} style={s.card}>
          <Text style={s.cardTitle}>{m.title}</Text>
          <Text style={s.cardSub}>
            {m.genre} - {Math.round((m.progress || 0) * 100)}% watched
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  greet: { color: colors.text, fontSize: 24, fontWeight: '900' },
  sub: { color: colors.muted, marginTop: 4, marginBottom: 16 },
  hero: {
    backgroundColor: '#101826',
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  tag: { color: colors.cyan, fontWeight: '800', fontSize: 11 },
  title: { color: colors.text, fontSize: 28, fontWeight: '900', marginTop: 6 },
  meta: { color: colors.muted, marginTop: 6 },
  play: {
    backgroundColor: colors.cyan,
    padding: 14,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 16,
  },
  playText: { color: '#000', fontWeight: '900' },
  label: {
    color: colors.text,
    fontWeight: '800',
    fontSize: 16,
    marginTop: 20,
    marginBottom: 10,
  },
  row2: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: 12,
    borderRadius: 10,
    marginBottom: 8,
  },
  rowText: { color: colors.text, fontWeight: '600' },
  statusRow: { flexDirection: 'row', alignItems: 'center' },
  dot: { width: 8, height: 8, borderRadius: 4, marginRight: 6 },
  status: { fontSize: 12, fontWeight: '700' },
  safety: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: 12,
    marginTop: 16,
  },
  card: {
    backgroundColor: colors.surface,
    padding: 14,
    borderRadius: radius.md,
    marginBottom: 10,
  },
  cardTitle: { color: colors.text, fontWeight: '800' },
  cardSub: { color: colors.muted, marginTop: 4 },
});