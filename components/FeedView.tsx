
import React, { useState, useRef, useEffect } from 'react';
import { MoreHorizontal, Heart, MessageCircle, Send, Bookmark, CheckCircle2, X, Trash2, Pin, Archive, Edit3, ChevronLeft, ChevronRight, Plus, Music, Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { Post, Story } from '../types';

interface FeedViewProps {
  posts: Post[];
  stories?: Story[];
  currentUserId?: string;
  savedPostIds?: string[];
  onProfileClick: (userId: string) => void;
  onPostClick?: (post: Post) => void;
  onLike: (postId: string) => void;
  onComment: (postId: string, text: string) => void;
  onStoryClick: (userId: string) => void;
  onDeletePost: (postId: string) => void;
  onToggleSave: (postId: string) => void;
  onUpdatePost: (post: Post) => void;
}

const FeedView: React.FC<FeedViewProps> = ({ 
  posts, stories = [], currentUserId, savedPostIds = [], onProfileClick, onPostClick, onLike, onComment, onStoryClick, onDeletePost, onToggleSave, onUpdatePost 
}) => {
  const [commentingOn, setCommentingOn] = useState<string | null>(null);
  const [commentText, setCommentText] = useState('');
  const [menuOpenFor, setMenuOpenFor] = useState<string | null>(null);
  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [carouselIndex, setCarouselIndex] = useState<Record<string, number>>({});

  // Gerenciamento de Áudio Global
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const toggleAudio = (post: Post) => {
    if (!post.audioUrl) return;

    if (playingAudioId === post.id) {
      audioRef.current?.pause();
      setPlayingAudioId(null);
    } else {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      audioRef.current = new Audio(post.audioUrl);
      audioRef.current.play().catch(e => console.error("Erro ao tocar música:", e));
      audioRef.current.onended = () => setPlayingAudioId(null);
      setPlayingAudioId(post.id);
    }
  };

  const handleCarouselNext = (postId: string, max: number) => {
    setCarouselIndex(prev => ({ ...prev, [postId]: Math.min((prev[postId] || 0) + 1, max - 1) }));
  };

  const handleCarouselPrev = (postId: string) => {
    setCarouselIndex(prev => ({ ...prev, [postId]: Math.max((prev[postId] || 0) - 1, 0) }));
  };

  const submitComment = (postId: string) => {
    if (commentText.trim()) {
      onComment(postId, commentText);
      setCommentText('');
      setCommentingOn(null);
    }
  };

  const uniqueUsersWithStories = Array.from(new Set(stories.map(s => s.userId)))
    .map(userId => stories.find(s => s.userId === userId)!);

  return (
    <div className="flex flex-col bg-white">
      {/* Stories Bar */}
      <div className="flex items-center space-x-6 px-6 py-6 overflow-x-auto no-scrollbar border-b-[4px] border-black bg-white">
        <div className="flex flex-col items-center space-y-2 flex-shrink-0 cursor-pointer group">
          <div className="relative w-20 h-20 rounded-full border-[4px] border-black p-[3px] group-active:scale-95 transition-all">
            <img src="https://picsum.photos/seed/me/200" className="w-full h-full rounded-full object-cover grayscale opacity-50" />
            <div className="absolute bottom-0 right-0 bg-black text-white rounded-full p-1.5 border-[3px] border-white">
              <Plus className="w-4 h-4" strokeWidth={4} />
            </div>
          </div>
          <span className="text-[10px] font-black uppercase tracking-tighter">Seu Story</span>
        </div>

        {uniqueUsersWithStories.map((story) => (
          <div 
            key={story.userId} 
            onClick={() => onStoryClick(story.userId)}
            className="flex flex-col items-center space-y-2 flex-shrink-0 cursor-pointer group"
          >
            <div className="w-20 h-20 rounded-full story-gradient p-[4px] group-active:scale-95 transition-all">
              <div className="w-full h-full rounded-full bg-white p-[3px] border-[2px] border-black">
                <img src={story.userAvatar} className="w-full h-full rounded-full object-cover" />
              </div>
            </div>
            <span className="text-[10px] font-black uppercase tracking-tighter truncate w-20 text-center">{story.username}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-col space-y-12 py-6">
        {posts.map((post) => (
          <article key={post.id} className="bg-white border-b-[4px] border-black pb-10 relative">
            {/* Header do Post */}
            <div className="flex items-center justify-between px-6 py-4">
              <div className="flex items-center space-x-4 cursor-pointer" onClick={() => onProfileClick(post.userId)}>
                <img src={post.userAvatar} className="w-10 h-10 rounded-full border-[3px] border-black p-[1px]" />
                <div className="flex flex-col">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-black uppercase tracking-widest">{post.username}</span>
                    {post.isVerifiedUser && <CheckCircle2 className="w-4 h-4 text-black fill-black" />}
                  </div>
                  {post.audioName && (
                    <button 
                      onClick={() => toggleAudio(post)}
                      className="flex items-center space-x-2 mt-0.5 overflow-hidden w-44 hover:opacity-70 active:scale-95 transition-all"
                    >
                      {playingAudioId === post.id ? <Pause className="w-3 h-3 text-blue-600 fill-current" /> : <Play className="w-3 h-3 text-blue-600 fill-current" />}
                      <div className={`flex space-x-2 whitespace-nowrap ${playingAudioId === post.id ? 'animate-marquee' : ''}`}>
                         <span className="text-[9px] font-black uppercase tracking-widest text-blue-600 italic">
                           {post.audioName} - {post.audioArtist}
                         </span>
                      </div>
                    </button>
                  )}
                </div>
              </div>
              
              <div className="relative">
                <button onClick={() => setMenuOpenFor(menuOpenFor === post.id ? null : post.id)} className="p-2 active:bg-gray-100"><MoreHorizontal className="w-6 h-6" /></button>
                {menuOpenFor === post.id && (
                  <div className="absolute right-0 top-10 bg-white border-[4px] border-black z-50 w-56 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden animate-in zoom-in duration-150">
                    {post.userId === currentUserId ? (
                      <>
                        <button onClick={() => { setMenuOpenFor(null); }} className="w-full px-5 py-4 text-left text-[11px] font-black uppercase flex items-center space-x-3 active:bg-gray-50 border-b-2 border-gray-100"><Edit3 className="w-4 h-4" /> <span>Editar</span></button>
                        <button onClick={() => { onDeletePost(post.id); setMenuOpenFor(null); }} className="w-full px-5 py-4 text-left text-[11px] font-black uppercase text-red-600 flex items-center space-x-3 active:bg-red-50"><Trash2 className="w-4 h-4" /> <span>Excluir</span></button>
                      </>
                    ) : (
                      <button onClick={() => setMenuOpenFor(null)} className="w-full px-5 py-4 text-left text-[11px] font-black uppercase text-red-600 active:bg-red-50">Denunciar Conteúdo</button>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Mídia */}
            <div 
              className="aspect-square bg-gray-50 relative overflow-hidden group border-y-[4px] border-black cursor-pointer"
              onClick={() => onPostClick && onPostClick(post)}
            >
              {Array.isArray(post.mediaUrl) ? (
                <>
                  <div className="flex transition-transform duration-500 h-full" style={{ transform: `translateX(-${(carouselIndex[post.id] || 0) * 100}%)` }}>
                    {post.mediaUrl.map((url, i) => (
                      <img key={i} src={url} className="w-full h-full object-cover flex-shrink-0" />
                    ))}
                  </div>
                  {post.mediaUrl.length > 1 && (
                    <div className="absolute inset-0 flex items-center justify-between px-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={(e) => { e.stopPropagation(); handleCarouselPrev(post.id); }} className="bg-white border-[3px] border-black text-black p-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none"><ChevronLeft strokeWidth={4} /></button>
                      <button onClick={(e) => { e.stopPropagation(); handleCarouselNext(post.id, post.mediaUrl.length); }} className="bg-white border-[3px] border-black text-black p-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none"><ChevronRight strokeWidth={4} /></button>
                    </div>
                  )}
                </>
              ) : post.mediaType === 'video' ? (
                <video src={post.mediaUrl as string} className="w-full h-full object-cover" muted loop />
              ) : (
                <img src={post.mediaUrl as string} className="w-full h-full object-cover" />
              )}
            </div>

            {/* Ações */}
            <div className="px-6 pt-6 flex items-center justify-between">
              <div className="flex items-center space-x-8">
                <button onClick={() => onLike(post.id)} className="active:scale-150 transition-transform">
                  <Heart className={`w-8 h-8 ${post.hasLiked ? 'fill-black text-black' : ''}`} strokeWidth={2.5} />
                </button>
                <button onClick={() => onPostClick && onPostClick(post)}>
                  <MessageCircle className="w-8 h-8" strokeWidth={2.5} />
                </button>
                <button>
                  <Send className="w-8 h-8 -rotate-12" strokeWidth={2.5} />
                </button>
              </div>
              <button onClick={() => onToggleSave(post.id)} className="active:scale-150 transition-transform">
                <Bookmark className={`w-8 h-8 ${savedPostIds.includes(post.id) ? 'fill-black text-black' : ''}`} strokeWidth={2.5} />
              </button>
            </div>

            {/* Conteúdo */}
            <div className="px-6 mt-6">
              <p className="text-[11px] font-black uppercase tracking-widest">{post.likesCount.toLocaleString()} curtidas</p>
              <div className="text-sm mt-3 leading-relaxed">
                <span className="font-black mr-2 uppercase text-xs">@{post.username}</span>
                <span className="text-gray-800 font-bold uppercase tracking-wide text-[11px]">{post.caption}</span>
              </div>
              
              {post.comments.length > 0 && (
                <button 
                  onClick={() => onPostClick && onPostClick(post)}
                  className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-3"
                >
                  Ver todos os {post.comments.length} comentários
                </button>
              )}
              
              <p className="text-[10px] text-gray-300 font-black uppercase mt-4 italic">{post.timestamp}</p>
            </div>
          </article>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-100%); }
        }
        .animate-marquee {
          animation: marquee 10s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default FeedView;
