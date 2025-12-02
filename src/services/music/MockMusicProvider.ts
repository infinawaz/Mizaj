import { MusicApiClient } from './MusicApiClient';
import { Track } from '../../models/Track';

const MOCK_TRACKS: Track[] = [
    {
        id: '1',
        title: 'Midnight City',
        artist: 'M83',
        durationSeconds: 243,
        thumbnailUrl: 'https://i.scdn.co/image/ab67616d0000b273212d23799634d58849b2241e',
        apiSource: 'mock',
    },
    {
        id: '2',
        title: 'Starboy',
        artist: 'The Weeknd',
        durationSeconds: 230,
        thumbnailUrl: 'https://i.scdn.co/image/ab67616d0000b2734718e28d24527d97157b7955',
        apiSource: 'mock',
    },
    {
        id: '3',
        title: 'Blinding Lights',
        artist: 'The Weeknd',
        durationSeconds: 200,
        thumbnailUrl: 'https://i.scdn.co/image/ab67616d0000b2738863bc11d2aa12b54f5aeb36',
        apiSource: 'mock',
    },
    {
        id: '4',
        title: 'Levitating',
        artist: 'Dua Lipa',
        durationSeconds: 203,
        thumbnailUrl: 'https://i.scdn.co/image/ab67616d0000b273bd26ede1ae69327010d49946',
        apiSource: 'mock',
    },
    {
        id: '5',
        title: 'Save Your Tears',
        artist: 'The Weeknd',
        durationSeconds: 215,
        thumbnailUrl: 'https://i.scdn.co/image/ab67616d0000b2738863bc11d2aa12b54f5aeb36',
        apiSource: 'mock',
    },
];

// Using a free sample MP3 for testing
const SAMPLE_STREAM_URL = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';

export class MockMusicProvider implements MusicApiClient {
    async searchTracks(query: string): Promise<Track[]> {
        return MOCK_TRACKS.filter((t) =>
            t.title.toLowerCase().includes(query.toLowerCase()) ||
            t.artist.toLowerCase().includes(query.toLowerCase())
        );
    }

    async getTrendingTracks(): Promise<Track[]> {
        return MOCK_TRACKS;
    }

    async getRecommendedTracks(): Promise<Track[]> {
        return MOCK_TRACKS.slice(0, 3);
    }

    async getStreamUrl(trackId: string): Promise<string> {
        return SAMPLE_STREAM_URL;
    }
}
