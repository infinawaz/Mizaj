import { Track } from '../../models/Track';

export interface MusicApiClient {
    searchTracks(query: string): Promise<Track[]>;
    getTrendingTracks(): Promise<Track[]>;
    getRecommendedTracks(): Promise<Track[]>;
    getStreamUrl(trackId: string): Promise<string>;
}
