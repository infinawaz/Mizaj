import React, { useState } from 'react';
import { View, Text, TextInput, FlatList, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { MockMusicProvider } from '../services/music/MockMusicProvider';
import { Track } from '../models/Track';
import { usePlayerStore } from '../store/usePlayerStore';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search as SearchIcon } from 'lucide-react-native';

const provider = new MockMusicProvider();

export default function SearchScreen() {
    const { colors } = useTheme();
    const { playTrack } = usePlayerStore();
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<Track[]>([]);

    const handleSearch = async (text: string) => {
        setQuery(text);
        if (text.length > 0) {
            const tracks = await provider.searchTracks(text);
            setResults(tracks);
        } else {
            setResults([]);
        }
    };

    const renderItem = ({ item }: { item: Track }) => (
        <TouchableOpacity
            style={[styles.item, { borderBottomColor: colors.border }]}
            onPress={() => playTrack(item)}
        >
            <Image source={{ uri: item.thumbnailUrl }} style={styles.thumbnail} />
            <View style={styles.info}>
                <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
                    {item.title}
                </Text>
                <Text style={[styles.artist, { color: colors.textSecondary }]} numberOfLines={1}>
                    {item.artist}
                </Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
            <View style={styles.header}>
                <Text style={[styles.headerTitle, { color: colors.text }]}>Search</Text>
            </View>

            <View style={[styles.searchBar, { backgroundColor: colors.surface }]}>
                <SearchIcon color={colors.textSecondary} size={20} />
                <TextInput
                    style={[styles.input, { color: colors.text }]}
                    placeholder="Songs, Artists, Albums"
                    placeholderTextColor={colors.textSecondary}
                    value={query}
                    onChangeText={handleSearch}
                />
            </View>

            <FlatList
                data={results}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                ListEmptyComponent={
                    query.length > 0 ? (
                        <Text style={[styles.emptyText, { color: colors.textSecondary }]}>No results found</Text>
                    ) : (
                        <Text style={[styles.emptyText, { color: colors.textSecondary }]}>Play what you love</Text>
                    )
                }
            />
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
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: 20,
        paddingHorizontal: 12,
        height: 48,
        borderRadius: 8,
        marginBottom: 20,
    },
    input: {
        flex: 1,
        marginLeft: 10,
        fontSize: 16,
    },
    listContent: {
        paddingBottom: 100,
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderBottomWidth: 1,
    },
    thumbnail: {
        width: 50,
        height: 50,
        borderRadius: 4,
    },
    info: {
        marginLeft: 16,
        flex: 1,
    },
    title: {
        fontSize: 16,
        fontWeight: '500',
    },
    artist: {
        fontSize: 14,
        marginTop: 4,
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 40,
        fontSize: 16,
    },
});
