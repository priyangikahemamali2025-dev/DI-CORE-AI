
import React, { useState, useEffect } from 'react';
import { UserProfile, SharedPost, SpecializedAI } from '../types';

interface ShareTabProps {
  user: UserProfile;
  ais: SpecializedAI[];
}

const ShareTab: React.FC<ShareTabProps> = ({ user, ais }) => {
  const [posts, setPosts] = useState<SharedPost[]>([]);
  const [isPosting, setIsPosting] = useState(false);
  const [newPostContent, setNewPostContent] = useState('');
  const [postType, setPostType] = useState<SharedPost['type']>('text');

  useEffect(() => {
    const defaultPosts: SharedPost[] = [
      {
        id: '1',
        userId: 'system',
        userName: 'DI-CORE Admin',
        userAvatar: 'https://images.unsplash.com/photo-1614728263952-84ea256f9679?w=100&h=100&fit=crop',
        type: 'text',
        content: 'NEXUS v5.0 解放。新しいゲームとフォロー機能が追加されました。',
        likes: 1204,
        isFollowing: true,
        comments: [],
        timestamp: Date.now() - 3600000
      }
    ];
    const stored = JSON.parse(localStorage.getItem('di-core-posts') || '[]');
    setPosts([...stored, ...defaultPosts]);
  }, []);

  const handlePost = () => {
    if (!newPostContent.trim()) return;
    const post: SharedPost = {
      id: Date.now().toString(),
      userId: 'user',
      userName: user.name,
      userAvatar: user.avatar,
      type: postType,
      content: newPostContent,
      likes: 0,
      isFollowing: true,
      isMe: true,
      comments: [],
      timestamp: Date.now()
    };
    const updated = [post, ...posts];
    setPosts(updated);
    localStorage.setItem('di-core-posts', JSON.stringify([post, ...posts.filter(p => p.isMe)]));
    setIsPosting(false);
    setNewPostContent('');
  };

  const toggleFollow = (id: string) => {
    setPosts(posts.map(p => p.id === id ? { ...p, isFollowing: !p.isFollowing } : p));
  };

  const deletePost = (id: string) => {
    if (confirm('この投稿を削除しますか？')) {
      const updated = posts.filter(p => p.id !== id);
      setPosts(updated);
      localStorage.setItem('di-core-posts', JSON.stringify(updated.filter(p => p.isMe)));
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setNewPostContent(reader.result as string);
        setPostType(file.type.startsWith('video') ? 'video' : 'image');
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="p-6 h-full bg-slate-950 animate-in fade-in duration-700 overflow-y-auto pb-32">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h2 className="text-2xl font-bold futuristic-font neon-text italic">NEXUS CORE</h2>
          <p className="text-[8px] text-slate-500 font-bold uppercase tracking-[0.3em]">Neural Feed Syncing...</p>
        </div>
        <button 
          onClick={() => setIsPosting(true)}
          className="px-6 py-2.5 bg-cyan-500 text-slate-950 rounded-2xl font-bold futuristic-font text-[10px] shadow-lg shadow-cyan-900/50"
        >
          BROADCAST
        </button>
      </div>

      <div className="space-y-12">
        {posts.map(post => (
          <div key={post.id} className="glass rounded-[40px] border border-cyan-900/20 overflow-hidden animate-in slide-in-from-bottom-8">
            <div className="p-6 flex items-center justify-between border-b border-slate-900/50">
              <div className="flex items-center space-x-4">
                <img src={post.userAvatar} className="w-12 h-12 rounded-full object-cover border-2 border-slate-900" />
                <div>
                  <h4 className="font-bold text-white text-sm futuristic-font">{post.userName}</h4>
                  <p className="text-[8px] text-slate-500 uppercase tracking-widest">{new Date(post.timestamp).toLocaleString()}</p>
                </div>
              </div>
              <div className="flex space-x-2">
                {post.isMe && <button onClick={() => deletePost(post.id)} className="text-red-500/50 hover:text-red-500 text-[10px] font-bold futuristic-font p-2">DELETE</button>}
                {!post.isMe && (
                  <button 
                    onClick={() => toggleFollow(post.id)}
                    className={`px-4 py-2 rounded-full text-[8px] font-bold futuristic-font transition-all ${post.isFollowing ? 'bg-slate-800 text-slate-500' : 'bg-cyan-500 text-slate-950'}`}
                  >
                    {post.isFollowing ? 'FOLLOWING' : 'FOLLOW'}
                  </button>
                )}
              </div>
            </div>

            <div className="p-1">
              {post.type === 'image' && <img src={post.content} className="w-full rounded-[30px]" />}
              {post.type === 'video' && <video src={post.content} controls className="w-full rounded-[30px]" />}
              {post.type === 'text' && <p className="p-8 text-slate-300 text-sm leading-relaxed whitespace-pre-wrap italic">{post.content}</p>}
            </div>

            <div className="px-8 py-5 bg-slate-900/30 flex items-center space-x-8">
              <button onClick={() => setPosts(posts.map(p => p.id === post.id ? {...p, likes: p.likes + 1} : p))} className="flex items-center space-x-2 group">
                <span className="text-xl transition-all group-hover:scale-125">💙</span>
                <span className="text-[10px] font-bold text-slate-400 futuristic-font">{post.likes}</span>
              </button>
              <button className="flex items-center space-x-2 group">
                <span className="text-xl transition-all group-hover:scale-125">💬</span>
                <span className="text-[10px] font-bold text-slate-400 futuristic-font">{post.comments.length}</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {isPosting && (
        <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-xl z-[400] flex items-center justify-center p-6">
          <div className="glass w-full max-w-md rounded-[50px] p-10 border border-cyan-500/30 animate-in zoom-in duration-300">
            <div className="flex justify-between items-center mb-10">
              <h3 className="text-2xl font-bold futuristic-font text-white italic">NEXUS BROADCAST</h3>
              <button onClick={() => setIsPosting(false)} className="text-slate-500 text-3xl">&times;</button>
            </div>

            <div className="flex space-x-3 mb-8">
               <button onClick={() => setPostType('text')} className={`flex-1 py-3 rounded-2xl text-[10px] font-bold futuristic-font border transition-all ${postType === 'text' ? 'bg-cyan-500 text-slate-950 border-cyan-400' : 'bg-slate-900 text-slate-500 border-slate-800'}`}>TEXT</button>
               <label className={`flex-1 py-3 rounded-2xl text-[10px] font-bold futuristic-font border text-center cursor-pointer transition-all ${postType === 'image' || postType === 'video' ? 'bg-cyan-500 text-slate-950 border-cyan-400' : 'bg-slate-900 text-slate-500 border-slate-800'}`}>
                 MEDIA
                 <input type="file" className="hidden" accept="image/*,video/*" onChange={handleFileUpload} />
               </label>
            </div>

            <textarea
              value={newPostContent}
              onChange={e => setNewPostContent(e.target.value)}
              placeholder="INPUT BROADCAST SIGNAL..."
              className="w-full h-48 p-6 rounded-[32px] bg-slate-900 border border-slate-800 focus:border-cyan-400 outline-none text-white text-xs futuristic-font mb-10 transition-all resize-none"
            />

            <button
              onClick={handlePost}
              className="w-full py-6 bg-cyan-500 text-slate-950 rounded-[30px] font-bold futuristic-font text-xs shadow-glow active:scale-95 transition-all"
            >
              BROADCAST DATA
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShareTab;
