export interface Track {
    id: string;
    title: string;
    artist: string;
    durationSeconds: number;
    thumbnailUrl: string;
    album?: string;
    apiSource: 'jamendo' | 'audius' | 'mock' | string;
}
