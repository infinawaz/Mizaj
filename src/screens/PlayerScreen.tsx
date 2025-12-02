import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Dimensions } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { usePlayerStore } from '../store/usePlayerStore';
import { ChevronDown, Play, Pause, SkipBack, SkipForward, Repeat, Shuffle } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import TrackPlayer, { useProgress, RepeatMode } from 'react-native-track-player';
import Slider from '@react-native-community/slider';

const { width } = Dimensions.get('window');

export default function PlayerScreen() {
    const { colors } = useTheme();
    const navigation = useNavigation();
    const {
        currentTrack,
        isPlaying,
        togglePlayPause,
        skipToNext,
        skipToPrevious,
        repeatMode,
        setRepeatMode,
        isShuffling,
        toggleShuffle
    } = usePlayerStore();

    const { position, duration } = useProgress();

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    };

    const handleSeek = async (value: number) => {
        await TrackPlayer.seekTo(value);
    };

    const toggleRepeat = () => {
        const nextMode = repeatMode === RepeatMode.Off ? RepeatMode.Queue :
            repeatMode === RepeatMode.Queue ? RepeatMode.Track : RepeatMode.Off;
        setRepeatMode(nextMode);
    };

    if (!currentTrack) return null;

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.closeButton}>
                    <ChevronDown color={colors.text} size={32} />
                </TouchableOpacity>
                <Text style={[styles.headerTitle, { color: colors.textSecondary }]}>Now Playing</Text>
                <View style={{ width: 32 }} />
            </View>

            <View style={styles.artworkContainer}>
                <Image source={{ uri: currentTrack.thumbnailUrl }} style={styles.artwork} />
            </View>

            <View style={styles.infoContainer}>
                <View>
                    <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
                        {currentTrack.title}
                    </Text>
                    <Text style={[styles.artist, { color: colors.textSecondary }]} numberOfLines={1}>
                        {currentTrack.artist}
                    </Text>
                </View>
            </View>

            <View style={styles.progressContainer}>
                <Slider
                    style={styles.slider}
                    minimumValue={0}
                    maximumValue={duration}
                    value={position}
                    onSlidingComplete={handleSeek}
                    minimumTrackTintColor={colors.primary}
                    maximumTrackTintColor={colors.textSecondary}
                    thumbTintColor={colors.primary}
                />
                <View style={styles.timeRow}>
                    <Text style={[styles.timeText, { color: colors.textSecondary }]}>{formatTime(position)}</Text>
                    <Text style={[styles.timeText, { color: colors.textSecondary }]}>{formatTime(duration)}</Text>
                </View>
            </View>

            <View style={styles.controlsContainer}>
                <TouchableOpacity onPress={toggleShuffle}>
                    <Shuffle color={isShuffling ? colors.primary : colors.textSecondary} size={24} />
                </TouchableOpacity>

                <TouchableOpacity onPress={skipToPrevious}>
                    <SkipBack color={colors.text} size={32} fill={colors.text} />
                </TouchableOpacity>

                <TouchableOpacity onPress={togglePlayPause} style={[styles.playButton, { backgroundColor: colors.primary }]}>
                    {isPlaying ? (
                        <Pause color={colors.background} size={32} fill={colors.background} />
                    ) : (
                        <Play color={colors.background} size={32} fill={colors.background} />
                    )}
                </TouchableOpacity>

                <TouchableOpacity onPress={skipToNext}>
                    <SkipForward color={colors.text} size={32} fill={colors.text} />
                </TouchableOpacity>

                <TouchableOpacity onPress={toggleRepeat}>
                    <Repeat color={repeatMode !== RepeatMode.Off ? colors.primary : colors.textSecondary} size={24} />
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        justifyContent: 'space-between',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 20,
    },
    closeButton: {
        padding: 8,
    },
    headerTitle: {
        fontSize: 16,
        fontWeight: '600',
    },
    artworkContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 30,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 12,
        elevation: 10,
    },
    artwork: {
        width: width - 60,
        height: width - 60,
        borderRadius: 12,
    },
    infoContainer: {
        marginBottom: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    artist: {
        fontSize: 18,
    },
    progressContainer: {
        marginBottom: 20,
    },
    slider: {
        width: '100%',
        height: 40,
    },
    timeRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
    },
    timeText: {
        fontSize: 12,
    },
    controlsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 40,
        paddingHorizontal: 10,
    },
    playButton: {
        width: 72,
        height: 72,
        borderRadius: 36,
        alignItems: 'center',
        justifyContent: 'center',
    },
});
