import { useState } from 'react'
import { Search, Plus, ArrowDownUp, Music } from 'lucide-react'

interface Track {
  id: string
  title: string
  artist: string
  genre: string
  bpm: number | null
  key: string | null
  duration: string
  thumbnail?: string
}

// Sample data - will be replaced with API data
const sampleTracks: Track[] = [
  { id: '1', title: 'Sample Track 1', artist: 'Artist Name', genre: 'Pop', bpm: 120, key: 'Am', duration: '03:45' },
  { id: '2', title: 'Another Song', artist: 'Different Artist', genre: 'Rock', bpm: 140, key: 'E', duration: '04:12' },
]

interface TrackLibraryProps {
  onNewTrack: () => void
}

export function TrackLibrary({ onNewTrack }: TrackLibraryProps) {
  const [activeTab, setActiveTab] = useState<'my-songs' | 'shared'>('my-songs')
  const [searchQuery, setSearchQuery] = useState('')
  const [tracks] = useState<Track[]>(sampleTracks)

  const filteredTracks = tracks.filter(track =>
    track.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    track.artist.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Track Separation</h1>

        <div className="flex items-center gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-64 pl-10 pr-4 py-2 bg-dark-elevated border border-subtle rounded-lg text-sm text-white placeholder-white/40 focus:outline-none focus:border-accent"
            />
          </div>

          {/* New Button */}
          <button
            onClick={onNewTrack}
            className="flex items-center gap-2 px-4 py-2 bg-accent text-black font-medium rounded-lg hover:bg-accent-hover transition-colors"
          >
            <Plus className="w-4 h-4" />
            New
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 mb-6">
        <button
          onClick={() => setActiveTab('my-songs')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'my-songs'
              ? 'bg-dark-elevated text-white'
              : 'text-white/60 hover:text-white hover:bg-dark-hover'
          }`}
        >
          My songs
        </button>
        <button
          onClick={() => setActiveTab('shared')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'shared'
              ? 'bg-dark-elevated text-white'
              : 'text-white/60 hover:text-white hover:bg-dark-hover'
          }`}
        >
          Shared
        </button>

        <div className="flex-1" />

        <button className="flex items-center gap-2 text-sm text-white/60 hover:text-white">
          Added
          <ArrowDownUp className="w-4 h-4" />
        </button>
      </div>

      {/* Track Count */}
      <p className="text-sm text-white/60 mb-4">{filteredTracks.length} songs</p>

      {/* Track Table */}
      <div className="bg-dark-bg rounded-lg overflow-hidden">
        {/* Table Header */}
        <div className="grid grid-cols-[1fr_180px_100px_80px_80px_80px] gap-4 px-4 py-3 border-b border-subtle text-sm text-white/50">
          <span>Title</span>
          <span>Artist</span>
          <span>Genre</span>
          <span>BPM</span>
          <span>Key</span>
          <span>Duration</span>
        </div>

        {/* Table Body */}
        {filteredTracks.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-white/40">
            <Music className="w-12 h-12 mb-4" />
            <p className="text-lg">No tracks yet</p>
            <p className="text-sm mt-1">Upload your first track to get started</p>
            <button
              onClick={onNewTrack}
              className="mt-4 flex items-center gap-2 px-4 py-2 bg-accent text-black font-medium rounded-lg hover:bg-accent-hover transition-colors"
            >
              <Plus className="w-4 h-4" />
              New Track
            </button>
          </div>
        ) : (
          <div className="divide-y divide-subtle">
            {filteredTracks.map((track) => (
              <div
                key={track.id}
                className="grid grid-cols-[1fr_180px_100px_80px_80px_80px] gap-4 px-4 py-3 hover:bg-dark-hover cursor-pointer transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-dark-elevated rounded flex items-center justify-center flex-shrink-0">
                    {track.thumbnail ? (
                      <img src={track.thumbnail} alt="" className="w-full h-full object-cover rounded" />
                    ) : (
                      <Music className="w-5 h-5 text-white/40" />
                    )}
                  </div>
                  <span className="truncate">{track.title}</span>
                </div>
                <span className="text-white/70 truncate self-center">{track.artist}</span>
                <span className="text-white/50 self-center">{track.genre || '-'}</span>
                <span className="text-white/70 self-center">{track.bpm || '-'}</span>
                <span className="text-white/70 self-center">{track.key || '-'}</span>
                <span className="text-white/50 self-center">{track.duration}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
