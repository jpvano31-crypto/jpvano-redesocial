
import React, { useState, useRef } from 'react';
import { X, Image, Video, Film, Check, Loader2, Music, Search, Play, Music2 } from 'lucide-react';
import { Post, User, Story } from '../types';
import { TRACKS_LIBRARY } from '../constants';

interface CreatePostViewProps {
  onCreated: (content: Post | Story) => void;
  currentUser: User;
}

type FilterType = 'none' | 'bw' | 'sepia' | 'vintage';
type ContentType = 'post' | 'story';

const CreatePostView: React.FC<CreatePostViewProps> = ({ onCreated, currentUser }) => {
  const [caption, setCaption] = useState('');
  const [mediaType, setMediaType] = useState<'image' | 'video'>('image');
  const [contentType, setContentType] = useState<ContentType>('post');
  const [selectedMedia, setSelectedMedia] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterType>('none');
  const [isUploading, setIsUploading] = useState(false);
  const [showMusicLibrary, setShowMusicLibrary] = useState(false);
  const [selectedTrack, setSelectedTrack] = useState<{name: string, artist: string, url: string} | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedMedia(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCreate = () => {
    if (!selectedMedia) return;
    setIsUploading(true);

    setTimeout(() => {
      if (contentType === 'post') {
        const newPost: Post = {
          id: `p-${Date.now()}`,
          userId: currentUser.id,
          username: currentUser.username,
          userAvatar: currentUser.avatar,
          mediaUrl: selectedMedia,
          mediaType: mediaType,
          caption: caption,
          likesCount: 0,
          hasLiked: false,
          comments: [],
          timestamp: 'Agora',
          isVerifiedUser: currentUser.isVerified,
          audioName: selectedTrack?.name,
          audioArtist: selectedTrack?.artist,
          audioUrl: selectedTrack?.url
        };
        onCreated(newPost);
      } else {
        const newStory: Story = {
          id: `s-${Date.now()}`,
          userId: currentUser.id,
          username: currentUser.username,
          userAvatar: currentUser.avatar,
          mediaUrl: selectedMedia,
          mediaType: mediaType,
          timestamp: Date.now(),
          audioName: selectedTrack?.name,
          audioUrl: selectedTrack?.url
        };
        onCreated(newStory);
      }
      setIsUploading(false);
    }, 1500);
  };

  const getFilterClass = (fid: FilterType) => {
    switch(fid) {
      case 'bw': return 'grayscale contrast-125';
      case 'sepia': return 'sepia brightness-90';
      case 'vintage': return 'contrast-110 brightness-110 saturate-50';
      default: return '';
    }
  };

  return (
    <div className="flex flex-col h-full bg-white relative">
      <header className="flex items-center justify-between px-6 py-6 border-b-[4px] border-black sticky top-0 bg-white z-20">
        <h2 className="text-xs font-black uppercase tracking-[0.2em]">Criar Conteúdo</h2>
        <button 
          onClick={handleCreate}
          disabled={!selectedMedia || isUploading}
          className={`text-black font-black text-xs uppercase tracking-widest border-[3px] border-black px-4 py-2 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-0.5 active:translate-y-0.5 transition-all ${(!selectedMedia || isUploading) ? 'opacity-20' : 'bg-black text-white'}`}
        >
          {isUploading ? <Loader2 className="animate-spin w-4 h-4" /> : 'Publicar'}
        </button>
      </header>

      <div className="flex bg-white border-b-[4px] border-black">
        <button 
          onClick={() => setContentType('post')}
          className={`flex-1 py-4 text-[10px] font-black uppercase tracking-widest transition-all ${contentType === 'post' ? 'bg-black text-white' : 'text-black'}`}
        >
          Post
        </button>
        <button 
          onClick={() => setContentType('story')}
          className={`flex-1 py-4 text-[10px] font-black uppercase tracking-widest transition-all ${contentType === 'story' ? 'bg-black text-white' : 'text-black'}`}
        >
          Story
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-0 space-y-0 no-scrollbar">
        <div className="relative aspect-square bg-gray-50 group border-b-[4px] border-black">
          {selectedMedia ? (
            mediaType === 'image' ? (
              <img src={selectedMedia} className={`w-full h-full object-cover ${getFilterClass(activeFilter)}`} />
            ) : (
              <video src={selectedMedia} className={`w-full h-full object-cover ${getFilterClass(activeFilter)}`} controls muted />
            )
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-gray-200">
              <Film className="w-16 h-16 mb-4" strokeWidth={3} />
              <p className="text-[10px] font-black uppercase tracking-widest">Nenhuma mídia selecionada</p>
            </div>
          )}
          
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-6 z-10">
            <button onClick={() => { setMediaType('image'); fileInputRef.current?.click(); }} className="bg-white border-[4px] border-black p-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"><Image className="w-6 h-6" strokeWidth={3} /></button>
            <button onClick={() => { setMediaType('video'); fileInputRef.current?.click(); }} className="bg-white border-[4px] border-black p-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"><Video className="w-6 h-6" strokeWidth={3} /></button>
          </div>
        </div>

        {selectedMedia && (
          <div className="px-6 py-8 border-b-[4px] border-black">
             <div className="flex items-center justify-between mb-6">
                <p className="text-[10px] font-black uppercase tracking-widest text-black">Música / Funk / Trap</p>
                <button 
                  onClick={() => setShowMusicLibrary(true)}
                  className="bg-black text-white px-4 py-2 text-[9px] font-black uppercase tracking-widest"
                >
                   {selectedTrack ? 'Alterar' : 'Adicionar Música'}
                </button>
             </div>
             {selectedTrack && (
                <div className="flex items-center space-x-4 bg-gray-50 border-[3px] border-black p-4">
                   <div className="bg-black text-white p-3"><Music2 className="w-5 h-5 animate-bounce" /></div>
                   <div className="flex-1">
                      <p className="text-[10px] font-black uppercase">{selectedTrack.name}</p>
                      <p className="text-[9px] font-bold uppercase text-gray-400">{selectedTrack.artist}</p>
                   </div>
                   <button onClick={() => setSelectedTrack(null)} className="text-red-600 font-black">X</button>
                </div>
             )}
          </div>
        )}

        {contentType === 'post' && (
          <div className="p-8 space-y-8">
            <div className="flex items-start space-x-6">
              <img src={currentUser.avatar} className="w-14 h-14 rounded-full object-cover border-[3px] border-black" />
              <textarea 
                placeholder="O QUE ESTÁ PENSANDO?..." 
                className="flex-1 min-h-[150px] border-none focus:ring-0 text-xs font-black uppercase outline-none bg-transparent"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
              />
            </div>
          </div>
        )}
      </div>

      {showMusicLibrary && (
        <div className="absolute inset-0 bg-white z-[100] flex flex-col animate-in slide-in-from-bottom duration-300">
           <header className="px-6 py-8 border-b-[4px] border-black flex items-center justify-between">
              <button onClick={() => setShowMusicLibrary(false)} className="p-2 border-[3px] border-black"><X className="w-6 h-6" /></button>
              <h2 className="text-sm font-black uppercase tracking-[0.2em]">Biblioteca</h2>
              <div className="w-10"></div>
           </header>
           <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {TRACKS_LIBRARY.map(track => (
                <div 
                  key={track.id} 
                  onClick={() => { setSelectedTrack({name: track.name, artist: track.artist, url: track.url}); setShowMusicLibrary(false); }}
                  className="flex items-center justify-between p-5 border-[3px] border-black hover:bg-black hover:text-white transition-all group cursor-pointer"
                >
                   <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-black flex items-center justify-center text-white group-hover:bg-white group-hover:text-black"><Play className="w-4 h-4 fill-current" /></div>
                      <div>
                         <p className="text-xs font-black uppercase">{track.name}</p>
                         <p className="text-[9px] font-bold uppercase group-hover:text-gray-300">{track.artist}</p>
                      </div>
                   </div>
                   <span className="text-[9px] font-black uppercase border border-current px-2 py-1">{track.genre}</span>
                </div>
              ))}
           </div>
        </div>
      )}

      <input type="file" ref={fileInputRef} onChange={handleFileChange} accept={mediaType === 'image' ? "image/*" : "video/*"} className="hidden" />
    </div>
  );
};

export default CreatePostView;
