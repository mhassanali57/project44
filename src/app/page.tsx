// app/linkedin/page.tsx
"use client";

import React from "react";

export const SITE_CONFIG = {
  siteKey: "linkedin",
  title: "LinkedIn — Hassan",
  heroTitle: "Welcome to Hassan's LinkedIn",
  posts: [
    {
      author: "Hassan",
      text: "Excited to share my new project built with Next.js 🚀",
      img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80",
      likes: 120,
      comments: 25
    },
    {
      author: "Hassan",
      text: "Just wrote an article on modern UI design trends.",
      img: "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?auto=format&fit=crop&w=600&q=80",
      likes: 95,
      comments: 12
    }
  ]
};

const Header: React.FC = () => (
  <header className="bg-white border-b sticky top-0 z-50">
    <div className="flex items-center justify-between px-6 py-3">
      <div className="flex items-center gap-2">
        <span className="text-blue-600 text-2xl font-bold">in</span>
        <h1 className="text-xl font-bold">LinkedIn Hassan</h1>
      </div>
      <input
        type="text"
        placeholder="Search Hassan"
        className="px-3 py-2 border rounded-md w-1/3"
      />
      <div className="flex gap-6 text-xl">
        <span>🏠</span>
        <span>👥</span>
        <span>💼</span>
        <span>💬</span>
        <span>🔔</span>
      </div>
    </div>
  </header>
);

const SidebarLeft: React.FC = () => (
  <aside className="w-64 bg-white border rounded-lg p-4">
    <div className="text-center">
      <img
        src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80"
        alt="Hassan"
        className="w-20 h-20 rounded-full mx-auto"
      />
      <h2 className="mt-3 font-bold">Hassan</h2>
      <p className="text-sm text-gray-600">Frontend Developer</p>
    </div>
    <div className="mt-4 text-sm text-gray-700">
      <p>Connections: 500+</p>
      <p>Profile Views: 120</p>
    </div>
  </aside>
);

const PostBox: React.FC = () => (
  <div className="bg-white border rounded-lg p-4 mb-6">
    <p className="text-gray-600">Start a post, Hassan...</p>
    <div className="flex gap-6 mt-3 text-sm text-gray-500">
      <span>📷 Photo</span>
      <span>🎥 Video</span>
      <span>📄 Article</span>
    </div>
  </div>
);

const PostCard: React.FC<{
  author: string;
  text: string;
  img: string;
  likes: number;
  comments: number;
}> = ({ author, text, img, likes, comments }) => (
  <div className="bg-white border rounded-lg p-4 mb-6">
    <h3 className="font-bold">{author}</h3>
    <p className="mt-2">{text}</p>
    <img src={img} alt={author} className="w-full mt-3 rounded" />
    <div className="flex justify-between mt-3 text-sm text-gray-600">
      <p>{likes} likes</p>
      <p>{comments} comments</p>
    </div>
  </div>
);

const Feed: React.FC<{ config: typeof SITE_CONFIG }> = ({ config }) => (
  <main className="flex-1">
    <PostBox />
    {config.posts.map((p, i) => (
      <PostCard key={i} {...p} />
    ))}
  </main>
);

const SidebarRight: React.FC = () => (
  <aside className="w-64 bg-white border rounded-lg p-4 text-sm">
    <h4 className="font-bold mb-3">Add to your feed</h4>
    <div className="space-y-3">
      <p>#HassanTech</p>
      <p>#WebDevelopment</p>
      <p>#UIUX</p>
    </div>
  </aside>
);

const Footer: React.FC = () => (
  <footer className="bg-white border-t mt-6 text-xs text-gray-500 py-6">
    <div className="max-w-6xl mx-auto flex flex-wrap gap-4 justify-center">
      <a href="#">About</a>
      <a href="#">Accessibility</a>
      <a href="#">Help Center</a>
      <a href="#">Privacy & Terms</a>
      <a href="#">Ad Choices</a>
    </div>
    <p className="text-center mt-3">© {new Date().getFullYear()} LinkedIn Hassan</p>
  </footer>
);

export default function Page() {
  const config = SITE_CONFIG;
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <div className="max-w-6xl mx-auto flex gap-6 mt-6 px-6">
        <SidebarLeft />
        <Feed config={config} />
        <SidebarRight />
      </div>
      <Footer />
    </div>
  );
}
