'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import { PROJECTS, BLOG_POSTS } from '@/src/data';
import { Navigation } from '@/src/components/Navigation';
import { SeoHead } from '@/src/components/SeoHead';
import Link from 'next/link';
import { FileJson, Copy, CheckCircle, ExternalLink } from 'lucide-react';

interface AppLayoutProps {
  children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const pathname = usePathname() || '/';
  const [showInspector, setShowInspector] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState(false);

  // Normalize path by stripping trailing slashes for clean matching (except on root "/")
  const normalizedPath = pathname.endsWith('/') && pathname.length > 1 
    ? pathname.slice(0, -1) 
    : pathname;

  // Resolve active views and metadata context for Schema graphs
  let currentProject = undefined;
  let activeBlogPost = undefined;
  let activePageTitle = "Mustapha Abdulsalam (Sabeer) | Frontend Developer & AI Builder";
  let activePageDesc = "Mustapha Abdulsalam (Sabeer) is a Frontend Developer, AI Builder, and Founder of Sabeer-Verse from Nigeria. He builds AI-powered web applications, clean web products for builders, students and lecturers.";

  if (normalizedPath === '/' || normalizedPath === '/index.html') {
    activePageTitle = "Mustapha Abdulsalam (Sabeer) | Frontend Developer & AI Builder";
    activePageDesc = "Mustapha Abdulsalam (Sabeer) is a Frontend Developer, AI Builder, and Founder of Sabeer-Verse from Nigeria. He builds AI-powered web applications, clean web products for builders, students and lecturers.";
  } else if (normalizedPath === '/about') {
    activePageTitle = "About Mustapha Sabeer Abdulsalam | Sabeer-Verse";
    activePageDesc = "About, experience, and professional focus of Mustapha Sabeer Abdulsalam.";
  } else if (normalizedPath === '/projects') {
    activePageTitle = "Projects | Sabeer-Verse";
    activePageDesc = "Explore Sabeer's software projects: Submitiv, Qovu, DevsKnot, Ask, ConnectCall Pro and HUSH.";
  } else if (normalizedPath.startsWith('/projects/')) {
    const slug = normalizedPath.substring('/projects/'.length);
    const resolvedProj = PROJECTS.find(p => p.id === slug);
    if (resolvedProj) {
      currentProject = resolvedProj;
      activePageTitle = resolvedProj.metaTitle;
      activePageDesc = resolvedProj.metaDesc;
    } else {
      activePageTitle = "404 - Page Not Found";
      activePageDesc = "The requested page does not exist in Sabeer-Verse.";
    }
  } else if (normalizedPath === '/blog') {
    activePageTitle = "Blog | Sabeer-Verse";
    activePageDesc = "Read articles by Sabeer about clean web development, tech insights, and system design.";
  } else if (normalizedPath.startsWith('/blog/')) {
    const slug = normalizedPath.substring('/blog/'.length);
    const resolvedPost = BLOG_POSTS.find(p => p.id === slug);
    if (resolvedPost) {
      activePageTitle = `${resolvedPost.title} | Sabeer-Verse Blog`;
      activePageDesc = resolvedPost.excerpt;
      activeBlogPost = resolvedPost;
    } else {
      activePageTitle = "404 - Post Not Found";
      activePageDesc = "The requested blog post does not exist.";
    }
  } else if (normalizedPath === '/contact') {
    activePageTitle = "Contact Sabeer | Mustapha Abdulsalam";
    activePageDesc = "Connect or contact Mustapha Sabeer Abdulsalam for collaboration and networking.";
  }

  // Generate current JSON Schema string for active inspection
  const activeSchemaJson = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://sabeer-ai.vercel.app/#person",
        "name": "Mustapha Abdulsalam",
        "alternateName": "Sabeer",
        "jobTitle": "Frontend Developer",
        "nationality": "Nigerian",
        "founder": {
          "@type": "Organization",
          "name": "Sabeer-Verse"
        },
        "brand": {
          "@type": "Brand",
          "name": "Sabeer-Verse"
        },
        "url": "https://sabeer-ai.vercel.app",
        "sameAs": [
          "https://www.linkedin.com/in/masabeer/",
          "https://x.com/_svbeer",
          "https://github.com/sabeerhub",
          "https://dev.to/sabeer"
        ],
        "knowsAbout": [
          "Frontend Engineering",
          "Artificial Intelligence",
          "Web Development",
          "Education Products",
          "Prompt engineer",
          "graphics designer",
          "content creator"
        ]
      },
      currentProject ? {
        "@type": "CreativeWork",
        "@id": `https://sabeer-ai.vercel.app/projects/${currentProject.id}/#work`,
        "name": currentProject.title,
        "headline": currentProject.tagline,
        "description": currentProject.description,
        "creator": { "@id": "https://sabeer-ai.vercel.app/#person" },
        "keywords": currentProject.techStack.join(', ')
      } : {
        "@type": "WebSite",
        "name": "Sabeer-Verse",
        "url": "https://sabeer-ai.vercel.app",
        "description": activePageDesc
      }
    ]
  }, null, 2);

  const handleCopySchemaObj = () => {
    navigator.clipboard.writeText(activeSchemaJson);
    setCopiedIndex(true);
    setTimeout(() => setCopiedIndex(false), 2000);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#fafafa] font-sans antialiased text-zinc-900 transition-colors selection:bg-zinc-900 selection:text-white" id="root-layout-wrapper">
      {/* Dynamic SEO Meta Engine */}
      <SeoHead 
        title={activePageTitle} 
        description={activePageDesc} 
        path={pathname} 
        project={currentProject} 
        blogPost={activeBlogPost}
      />

      {/* Navigation Bar */}
      <Navigation currentPath={pathname} />

      {/* Main Page Area */}
      <main className="flex-grow max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-4" id="primary-view-container">
        {children}
      </main>

      {/* Apple-level minimal footer */}
      <footer className="bg-white border-t border-zinc-100 py-12 text-center" id="global-editorial-footer">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          
          {/* Linked indices grid */}
          <div className="flex flex-wrap justify-center gap-6 text-[10px] font-mono text-zinc-400 uppercase tracking-widest pb-4" id="footer-directory-indexes">
            <Link href="/" className="hover:text-zinc-900 transition-colors">Home</Link>
            <Link href="/about" className="hover:text-zinc-900 transition-colors">About</Link>
            <Link href="/projects" className="hover:text-zinc-900 transition-colors">Projects</Link>
            <Link href="/blog" className="hover:text-zinc-900 transition-colors">Blog</Link>
            <Link href="/contact" className="hover:text-zinc-900 transition-colors">Contact</Link>
          </div>

          <p className="text-xs text-zinc-450 font-sans leading-relaxed">
            Mustapha Abdulsalam (Sabeer) · Founder, Sabeer Verse · Nigeria
          </p>
        </div>
      </footer>
    </div>
  );
}
