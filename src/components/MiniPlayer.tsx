import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { usePlayerStore } from '../store/usePlayerStore';
import { useTheme } from '../theme/ThemeContext';
import { Play, Pause } from 'lucide-react-native';

export default function MiniPlayer() {
    const navigation = useNavigation();
    const { colors } = useTheme();
    const { currentTrack, isPlaying, togglePlayPause } = usePlayerStore();

    if (!currentTrack) return null;

    return (
        <TouchableOpacity
            style={[styles.container, { backgroundColor: colors.surface, borderTopColor: colors.border }]}
            onPress={() => navigation.navigate('Player' as never)}
            activeOpacity={0.9}
        >
            <Image source={{ uri: currentTrack.thumbnailUrl }} style={styles.thumbnail} />
            <View style={styles.info}>
                <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
                    {currentTrack.title}
                </Text>
                <Text style={[styles.artist, { color: colors.textSecondary }]} numberOfLines={1}>
                    {currentTrack.artist}
                </Text>
            </View>
            <TouchableOpacity onPress={togglePlayPause} style={styles.playButton}>
                {isPlaying ? (
                    <Pause color={colors.text} size={24} fill={colors.text} />
                ) : (
                    <Play color={colors.text} size={24} fill={colors.text} />
                )}
            </TouchableOpacity>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 8,
        borderTopWidth: 1,
        height: 64,
        position: 'absolute',
        bottom: 49, // Height of tab bar roughly
        left: 0,
        right: 0,
    },
    thumbnail: {
        width: 48,
        height: 48,
        borderRadius: 4,
        backgroundColor: '#333',
    },
    info: {
        flex: 1,
        marginLeft: 12,
        justifyContent: 'center',
    },
    title: {
        fontSize: 14,
        fontWeight: '600',
    },
    artist: {
        fontSize: 12,
    },
    playButton: {
        padding: 8,
    },
});
