import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Heart, ListMusic, Clock } from 'lucide-react-native';

export default function LibraryScreen() {
    const { colors } = useTheme();

    const MenuItem = ({ icon: Icon, title }: { icon: any, title: string }) => (
        <TouchableOpacity style={[styles.menuItem, { backgroundColor: colors.surface }]}>
            <View style={[styles.iconContainer, { backgroundColor: colors.background }]}>
                <Icon color={colors.primary} size={24} />
            </View>
            <Text style={[styles.menuTitle, { color: colors.text }]}>{title}</Text>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
            <View style={styles.header}>
                <Text style={[styles.headerTitle, { color: colors.text }]}>Your Library</Text>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                <MenuItem icon={Heart} title="Liked Songs" />
                <MenuItem icon={ListMusic} title="Playlists" />
                <MenuItem icon={Clock} title="Recently Played" />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        padding: 20,
        paddingBottom: 10,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: 'bold',
    },
    content: {
        padding: 20,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderRadius: 8,
        marginBottom: 12,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
    menuTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginLeft: 16,
    },
});
