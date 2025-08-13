"use client";

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { 
  Menu, 
  X, 
  ChevronDown, 
  MapPin, 
  Phone, 
  Clock, 
  Calendar,
  Heart,
  Users,
  Award,
  Stethoscope,
  Building2,
  ArrowRight,
  Play,
  Pause,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  ArrowLeft
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

// Webtoon Viewer Component
interface WebtoonPanel {
  id: number;
  imageUrl: string;
  alt: string;
}

interface WebtoonViewerProps {
  panels: WebtoonPanel[];
  onComplete?: () => void;
  autoPlay?: boolean;
  className?: string;
}

const WebtoonViewer: React.FC<WebtoonViewerProps> = ({ 
  panels, 
  onComplete, 
  autoPlay = false,
  className 
}) => {
  const [currentPanel, setCurrentPanel] = useState(0);
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [zoom, setZoom] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isPlaying && currentPanel < panels.length - 1) {
      const timer = setTimeout(() => {
        setCurrentPanel(prev => prev + 1);
      }, 3000);
      return () => clearTimeout(timer);
    } else if (currentPanel === panels.length - 1 && onComplete) {
      onComplete();
    }
  }, [currentPanel, isPlaying, panels.length, onComplete]);

  const handleNext = () => {
    if (currentPanel < panels.length - 1) {
      setCurrentPanel(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentPanel > 0) {
      setCurrentPanel(prev => prev - 1);
    }
  };

  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev * 1.2, 3));
  };

  const handleZoomOut = () => {
    setZoom(prev => Math.max(prev / 1.2, 0.5));
  };

  const handleReset = () => {
    setZoom(1);
    setPosition({ x: 0, y: 0 });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (zoom > 1) {
      setIsDragging(true);
      setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging && zoom > 1) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <div className={cn("relative w-full h-screen bg-white overflow-hidden", className)}>
      {/* Controls */}
      <div className="absolute top-4 right-4 z-20 flex gap-2">
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="p-2 bg-[#0EA5E9] text-white rounded-full hover:bg-[#0284C7] transition-colors"
        >
          {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
        </button>
        <button
          onClick={handleZoomIn}
          className="p-2 bg-white text-[#0EA5E9] rounded-full border border-gray-200 hover:bg-gray-50 transition-colors"
        >
          <ZoomIn className="w-5 h-5" />
        </button>
        <button
          onClick={handleZoomOut}
          className="p-2 bg-white text-[#0EA5E9] rounded-full border border-gray-200 hover:bg-gray-50 transition-colors"
        >
          <ZoomOut className="w-5 h-5" />
        </button>
        <button
          onClick={handleReset}
          className="p-2 bg-white text-[#0EA5E9] rounded-full border border-gray-200 hover:bg-gray-50 transition-colors"
        >
          <RotateCcw className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-20 flex items-center gap-4">
        <button
          onClick={handlePrev}
          disabled={currentPanel === 0}
          className="p-2 bg-white text-[#0EA5E9] rounded-full border border-gray-200 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <span className="px-4 py-2 bg-white rounded-full border border-gray-200 text-sm font-medium">
          {currentPanel + 1} / {panels.length}
        </span>
        <button
          onClick={handleNext}
          disabled={currentPanel === panels.length - 1}
          className="p-2 bg-white text-[#0EA5E9] rounded-full border border-gray-200 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Webtoon Panel */}
      <div 
        ref={containerRef}
        className="w-full h-full flex items-center justify-center cursor-grab active:cursor-grabbing"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={currentPanel}
            src={panels[currentPanel]?.imageUrl || "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=1200&fit=crop"}
            alt={panels[currentPanel]?.alt || `Panel ${currentPanel + 1}`}
            className="max-w-full max-h-full object-contain select-none"
            style={{
              transform: `scale(${zoom}) translate(${position.x / zoom}px, ${position.y / zoom}px)`,
              transition: isDragging ? 'none' : 'transform 0.2s ease-out'
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            draggable={false}
          />
        </AnimatePresence>
      </div>
    </div>
  );
};

// Navigation Component
interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  hasDropdown?: boolean;
  className?: string;
  onClick?: () => void;
}

const NavLink: React.FC<NavLinkProps> = ({ href, children, hasDropdown = false, className = "", onClick }) => (
  <motion.a
    href={href}
    onClick={onClick}
    className={cn("relative group text-sm font-medium text-gray-700 hover:text-[#0EA5E9] transition-colors duration-200 flex items-center py-2", className)}
    whileHover="hover"
  >
    {children}
    {hasDropdown && <ChevronDown className="ml-1 w-4 h-4" />}
    <motion.div
      className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0EA5E9]"
      variants={{ initial: { scaleX: 0 }, hover: { scaleX: 1 } }}
      initial="initial"
      transition={{ duration: 0.3, ease: "easeOut" }}
    />
  </motion.a>
);

// Header Component
const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 10);
  });

  return (
    <motion.header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-transparent"
      )}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <motion.div 
            className="flex items-center"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Stethoscope className="w-8 h-8 text-[#0EA5E9] mr-2" />
            <span className="text-xl font-bold text-gray-900">프리미엄 병원</span>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <NavLink href="/">메인</NavLink>
            <NavLink href="/about">병원소개</NavLink>
            <NavLink href="/hospital-info">진료안내</NavLink>
            <NavLink href="/location">오시는길</NavLink>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-gray-200"
            >
              <div className="px-2 pt-2 pb-3 space-y-1">
                <NavLink href="/" onClick={() => setIsMobileMenuOpen(false)}>메인</NavLink>
                <NavLink href="/about" onClick={() => setIsMobileMenuOpen(false)}>병원소개</NavLink>
                <NavLink href="/hospital-info" onClick={() => setIsMobileMenuOpen(false)}>진료안내</NavLink>
                <NavLink href="/location" onClick={() => setIsMobileMenuOpen(false)}>오시는길</NavLink>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

// Main Page Component
const WebtoonHospitalPage: React.FC = () => {
  const [currentWebtoonPage, setCurrentWebtoonPage] = useState(0);
  const [isNavVisible, setIsNavVisible] = useState(true);
  
  const { scrollY } = useScroll();

  // Handle navigation visibility on scroll
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() || 0;
    if (latest > previous && latest > 150) {
      setIsNavVisible(false);
    } else {
      setIsNavVisible(true);
    }
  });
  
  const webtoonPages = [
    {
      id: 1,
      title: "프리미엄 병원의 시작",
      panels: [
        { id: 1, imageUrl: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=1200&fit=crop", alt: "병원 외관" },
        { id: 2, imageUrl: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=800&h=1200&fit=crop", alt: "의료진" },
        { id: 3, imageUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=1200&fit=crop", alt: "최신 장비" },
      ]
    },
    {
      id: 2,
      title: "원장님의 이야기",
      panels: [
        { id: 4, imageUrl: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&h=1200&fit=crop", alt: "원장님" },
        { id: 5, imageUrl: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800&h=1200&fit=crop", alt: "진료실" },
        { id: 6, imageUrl: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=800&h=1200&fit=crop", alt: "환자 상담" },
      ]
    }
  ];

  const handleWebtoonComplete = () => {
    if (currentWebtoonPage < webtoonPages.length - 1) {
      setCurrentWebtoonPage(prev => prev + 1);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Back to Showcase Navigation */}
      <motion.div
        className="fixed top-6 left-6 z-50"
        initial={{ opacity: 0, x: -20 }}
        animate={{ 
          opacity: isNavVisible ? 1 : 0, 
          x: isNavVisible ? 0 : -20 
        }}
        transition={{ duration: 0.3 }}
      >
        <Link href="/">
          <motion.div
            className="flex items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur-md rounded-full border border-gray-200 text-gray-800 hover:bg-white/95 transition-all shadow-sm"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm font-medium">쇼케이스로 돌아가기</span>
          </motion.div>
        </Link>
      </motion.div>

      <Header />
      
      {/* Hero Section with Webtoon */}
      <section className="pt-16 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-8"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
              프리미엄 병원에 오신 것을 환영합니다
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              최고의 의료진과 최신 장비로 여러분의 건강을 책임집니다
            </p>
          </motion.div>

          {/* Webtoon Viewer */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white rounded-2xl shadow-xl overflow-hidden"
          >
            <div className="p-4 bg-[#0EA5E9] text-white">
              <h2 className="text-2xl font-bold">{webtoonPages[currentWebtoonPage].title}</h2>
            </div>
            <WebtoonViewer
              panels={webtoonPages[currentWebtoonPage].panels}
              onComplete={handleWebtoonComplete}
              autoPlay={false}
            />
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <Calendar className="w-12 h-12 text-[#0EA5E9] mb-4" />
              <h3 className="text-xl font-semibold mb-2">온라인 예약</h3>
              <p className="text-gray-600 mb-4">간편하게 온라인으로 진료 예약을 하세요</p>
              <button className="bg-[#0EA5E9] text-white px-6 py-2 rounded-lg hover:bg-[#0284C7] transition-colors flex items-center">
                예약하기 <ArrowRight className="ml-2 w-4 h-4" />
              </button>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <MapPin className="w-12 h-12 text-[#0EA5E9] mb-4" />
              <h3 className="text-xl font-semibold mb-2">오시는 길</h3>
              <p className="text-gray-600 mb-4">병원 위치와 교통편을 확인하세요</p>
              <button className="bg-[#0EA5E9] text-white px-6 py-2 rounded-lg hover:bg-[#0284C7] transition-colors flex items-center">
                길찾기 <ArrowRight className="ml-2 w-4 h-4" />
              </button>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <Phone className="w-12 h-12 text-[#0EA5E9] mb-4" />
              <h3 className="text-xl font-semibold mb-2">전화 상담</h3>
              <p className="text-gray-600 mb-4">궁금한 점이 있으시면 언제든 연락하세요</p>
              <button className="bg-[#0EA5E9] text-white px-6 py-2 rounded-lg hover:bg-[#0284C7] transition-colors flex items-center">
                상담하기 <ArrowRight className="ml-2 w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
              왜 프리미엄 병원을 선택해야 할까요?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              환자 중심의 의료 서비스와 최고 수준의 치료를 제공합니다
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Award, title: "전문의료진", desc: "풍부한 경험과 전문성을 갖춘 의료진" },
              { icon: Building2, title: "최신시설", desc: "첨단 의료장비와 쾌적한 환경" },
              { icon: Heart, title: "환자중심", desc: "환자의 입장에서 생각하는 맞춤 치료" },
              { icon: Users, title: "신뢰관계", desc: "환자와의 신뢰를 바탕으로 한 진료" }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="text-center p-6 rounded-xl hover:bg-gray-50 transition-colors"
              >
                <feature.icon className="w-16 h-16 text-[#0EA5E9] mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Stethoscope className="w-8 h-8 text-[#0EA5E9] mr-2" />
                <span className="text-xl font-bold">프리미엄 병원</span>
              </div>
              <p className="text-gray-400">
                환자의 건강과 행복을 최우선으로 생각하는 병원입니다.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">연락처</h3>
              <div className="space-y-2 text-gray-400">
                <div className="flex items-center">
                  <Phone className="w-4 h-4 mr-2" />
                  <span>02-1234-5678</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span>서울시 강남구 테헤란로 123</span>
                </div>
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-2" />
                  <span>평일 09:00 - 18:00</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">진료시간</h3>
              <div className="space-y-2 text-gray-400">
                <div>평일: 09:00 - 18:00</div>
                <div>토요일: 09:00 - 13:00</div>
                <div>일요일/공휴일: 휴진</div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 프리미엄 병원. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default WebtoonHospitalPage;