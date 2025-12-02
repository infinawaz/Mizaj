import { create } from 'zustand';
import { Track } from '../models/Track';
import TrackPlayer, { State, RepeatMode } from 'react-native-track-player';

interface PlayerState {
    currentTrack: Track | null;
    queue: Track[];
    isPlaying: boolean;
    repeatMode: RepeatMode;
    isShuffling: boolean;

    // Actions
    playTrack: (track: Track) => Promise<void>;
    togglePlayPause: () => Promise<void>;
    skipToNext: () => Promise<void>;
    skipToPrevious: () => Promise<void>;
    setRepeatMode: (mode: RepeatMode) => void;
    toggleShuffle: () => void;
    addToQueue: (track: Track) => void;
}

export const usePlayerStore = create<PlayerState>((set, get) => ({
    currentTrack: null,
    queue: [],
    isPlaying: false,
    repeatMode: RepeatMode.Off,
    isShuffling: false,

    playTrack: async (track: Track) => {
        const { queue } = get();
        // If track not in queue, add it to the front or replace queue? 
        // For simplicity, we'll just play it.

        await TrackPlayer.reset();
        await TrackPlayer.add({
            id: track.id,
            url: await getStreamUrl(track), // We need to resolve URL here or in the provider
            title: track.title,
            artist: track.artist,
            artwork: track.thumbnailUrl,
            duration: track.durationSeconds,
        });
        await TrackPlayer.play();
        set({ currentTrack: track, isPlaying: true });
    },

    togglePlayPause: async () => {
        const state = await TrackPlayer.getState();
        if (state === State.Playing) {
            await TrackPlayer.pause();
            set({ isPlaying: false });
        } else {
            await TrackPlayer.play();
            set({ isPlaying: true });
        }
    },

    skipToNext: async () => {
        await TrackPlayer.skipToNext();
        // Update current track from queue logic (simplified for now)
    },

    skipToPrevious: async () => {
        await TrackPlayer.skipToPrevious();
    },

    setRepeatMode: (mode: RepeatMode) => {
        TrackPlayer.setRepeatMode(mode);
        set({ repeatMode: mode });
    },

    toggleShuffle: () => {
        const { isShuffling } = get();
        // TrackPlayer doesn't have built-in shuffle toggle for the queue order usually, 
        // but we can implement queue shuffling logic here.
        set({ isShuffling: !isShuffling });
    },

    addToQueue: (track: Track) => {
        set((state) => ({ queue: [...state.queue, track] }));
        // Also add to TrackPlayer queue
    },
}));

// Helper to get URL (Circular dependency avoidance - ideally inject provider)
import { MockMusicProvider } from '../services/music/MockMusicProvider';
const provider = new MockMusicProvider();
async function getStreamUrl(track: Track) {
    // In a real app, we might check track.apiSource to pick the right provider
    return provider.getStreamUrl(track.id);
}
