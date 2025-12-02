import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, ScrollView } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { MockMusicProvider } from '../services/music/MockMusicProvider';
import { Track } from '../models/Track';
import { usePlayerStore } from '../store/usePlayerStore';
import { SafeAreaView } from 'react-native-safe-area-context';

const provider = new MockMusicProvider();

export default function HomeScreen() {
    const { colors } = useTheme();
    const { playTrack } = usePlayerStore();
    const [trending, setTrending] = useState<Track[]>([]);
    const [recommended, setRecommended] = useState<Track[]>([]);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        const trendingTracks = await provider.getTrendingTracks();
        const recommendedTracks = await provider.getRecommendedTracks();
        setTrending(trendingTracks);
        setRecommended(recommendedTracks);
    };

    const renderTrackCard = ({ item }: { item: Track }) => (
        <TouchableOpacity
            style={[styles.card, { backgroundColor: colors.surface }]}
            onPress={() => playTrack(item)}
        >
            <Image source={{ uri: item.thumbnailUrl }} style={styles.cardImage} />
            <Text style={[styles.cardTitle, { color: colors.text }]} numberOfLines={1}>
                {item.title}
            </Text>
            <Text style={[styles.cardArtist, { color: colors.textSecondary }]} numberOfLines={1}>
                {item.artist}
            </Text>
        </TouchableOpacity>
    );

    const renderListItem = ({ item }: { item: Track }) => (
        <TouchableOpacity
            style={[styles.listItem, { borderBottomColor: colors.border }]}
            onPress={() => playTrack(item)}
        >
            <Image source={{ uri: item.thumbnailUrl }} style={styles.listImage} />
            <View style={styles.listInfo}>
                <Text style={[styles.listTitle, { color: colors.text }]} numberOfLines={1}>
                    {item.title}
                </Text>
                <Text style={[styles.listArtist, { color: colors.textSecondary }]} numberOfLines={1}>
                    {item.artist}
                </Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    <Text style={[styles.greeting, { color: colors.text }]}>Mizaj</Text>
                    <Text style={[styles.subGreeting, { color: colors.textSecondary }]}>Mood for Music</Text>
                </View>

                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: colors.text }]}>Trending Now</Text>
                    <FlatList
                        data={trending}
                        renderItem={renderTrackCard}
                        keyExtractor={(item) => item.id}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.horizontalList}
                    />
                </View>

                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: colors.text }]}>Recommended for You</Text>
                    <View style={styles.verticalList}>
                        {recommended.map((item) => (
                            <View key={item.id}>
                                {renderListItem({ item })}
                            </View>
                        ))}
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: 100, // Space for MiniPlayer
    },
    header: {
        padding: 20,
    },
    greeting: {
        fontSize: 32,
        fontWeight: 'bold',
        fontFamily: 'serif', // Attempt to give it a bit of "Mizaj" feel
    },
    subGreeting: {
        fontSize: 16,
        marginTop: 4,
    },
    section: {
        marginTop: 24,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '600',
        marginLeft: 20,
        marginBottom: 12,
    },
    horizontalList: {
        paddingHorizontal: 16,
    },
    card: {
        width: 140,
        marginHorizontal: 4,
        padding: 8,
        borderRadius: 8,
    },
    cardImage: {
        width: '100%',
        height: 124,
        borderRadius: 8,
        marginBottom: 8,
    },
    cardTitle: {
        fontSize: 14,
        fontWeight: '600',
    },
    cardArtist: {
        fontSize: 12,
        marginTop: 2,
    },
    verticalList: {
        paddingHorizontal: 20,
    },
    listItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#333',
    },
    listImage: {
        width: 50,
        height: 50,
        borderRadius: 4,
    },
    listInfo: {
        marginLeft: 12,
        flex: 1,
    },
    listTitle: {
        fontSize: 16,
        fontWeight: '500',
    },
    listArtist: {
        fontSize: 14,
        marginTop: 2,
    },
});
