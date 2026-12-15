import { View, Text, TouchableOpacity, StyleSheet, Switch } from 'react-native';
import { Device } from '../types';
import { colors, spacing, radius } from '../constants/theme';

type Props = {
  device: Device;
  testing: boolean;
  onTest: () => void;
  onToggle: () => void;
};

export function DeviceCard({ device, testing, onTest, onToggle }: Props) {
  const connected = device.isConnected;

  return (
    <View style={s.card}>
      <View style={s.row}>
        <View style={s.info}>
          <Text style={s.name}>{device.name}</Text>
          <Text style={s.sub}>
            {device.type} · {device.provider}
          </Text>
          <View style={s.statusRow}>
            <View
              style={[
                s.dot,
                { backgroundColor: connected ? colors.green : colors.muted },
              ]}
            />
            <Text
              style={[
                s.status,
                { color: connected ? colors.green : colors.muted },
              ]}
            >
              {connected ? 'Connected' : 'Not connected'}
            </Text>
          </View>
        </View>
        <Switch value={connected} onValueChange={onToggle} />
      </View>

      <TouchableOpacity
        onPress={onTest}
        disabled={!connected || testing}
        style={[s.test, (!connected || testing) && s.testDisabled]}
      >
        <Text style={[s.testText, (!connected || testing) && s.testTextDisabled]}>
          {testing ? 'Testing...' : 'Test Device'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const s = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  info: {
    flex: 1,
    marginRight: 12,
  },
  name: {
    color: colors.text,
    fontWeight: '800',
    fontSize: 16,
  },
  sub: {
    color: colors.muted,
    fontSize: 12,
    marginTop: 2,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  status: {
    fontSize: 12,
    fontWeight: '700',
  },
  test: {
    marginTop: 12,
    backgroundColor: colors.surface2,
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  testDisabled: {
    opacity: 0.4,
  },
  testText: {
    color: colors.cyan,
    fontWeight: '700',
  },
  testTextDisabled: {
    color: colors.muted,
  },
});