import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Switch } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SettingsScreen() {
    const { colors, theme, toggleTheme } = useTheme();

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
            <View style={styles.header}>
                <Text style={[styles.headerTitle, { color: colors.text }]}>Settings</Text>
            </View>

            <View style={styles.section}>
                <View style={styles.row}>
                    <Text style={[styles.label, { color: colors.text }]}>Dark Mode</Text>
                    <Switch
                        value={theme === 'dark'}
                        onValueChange={toggleTheme}
                        trackColor={{ false: '#767577', true: colors.primary }}
                        thumbColor={'#f4f3f4'}
                    />
                </View>
            </View>

            <View style={styles.section}>
                <Text style={[styles.sectionHeader, { color: colors.textSecondary }]}>About</Text>
                <Text style={[styles.text, { color: colors.text }]}>Mizaj v1.0.0</Text>
                <Text style={[styles.subtext, { color: colors.textSecondary }]}>
                    A mood-first music experience.
                </Text>
                <Text style={[styles.subtext, { color: colors.textSecondary, marginTop: 8 }]}>
                    Streams music from third-party APIs. No ads.
                </Text>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        padding: 20,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: 'bold',
    },
    section: {
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#333',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    label: {
        fontSize: 18,
    },
    sectionHeader: {
        fontSize: 14,
        marginBottom: 12,
        textTransform: 'uppercase',
    },
    text: {
        fontSize: 16,
        marginBottom: 4,
    },
    subtext: {
        fontSize: 14,
    },
});
