"use client"

import React, { useState } from "react"
import { motion, useScroll, useMotionValueEvent } from "framer-motion"
import { 
  Calendar, Clock, Star, Users, Award, Phone, Mail, MapPin, 
  Menu, X, ChevronDown, Heart, BookOpen, Stethoscope, Activity, 
  Shield, UserCheck, ChevronLeft
} from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

// Button Component
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost"
  size?: "sm" | "lg" | "default"
  children: React.ReactNode
}

const Button = ({ variant = "default", size = "default", className = "", children, ...props }: ButtonProps) => {
  const baseClasses = "inline-flex items-center justify-center font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/20 disabled:pointer-events-none disabled:opacity-50 rounded-full"
  
  const variants = {
    default: "bg-teal-600 text-white hover:bg-teal-700 shadow-lg",
    outline: "border-2 border-teal-600 text-teal-600 hover:bg-teal-600 hover:text-white",
    ghost: "text-teal-600 hover:bg-teal-50",
  }
  
  const sizes = {
    sm: "h-8 px-4 text-sm",
    default: "h-10 px-6 text-base",
    lg: "h-12 px-8 text-lg",
  }
  
  return (
    <button
      className={cn(baseClasses, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  )
}

// Card Component
const Card = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={cn("bg-white rounded-2xl shadow-lg border border-gray-100", className)}>
    {children}
  </div>
)

// Badge Component
const Badge = ({ children, variant = "default", className = "" }: { children: React.ReactNode; variant?: "default" | "secondary"; className?: string }) => {
  const variants = {
    default: "bg-teal-100 text-teal-800",
    secondary: "bg-gray-100 text-gray-800",
  }
  
  return (
    <span className={cn("inline-flex items-center px-3 py-1 rounded-full text-sm font-medium", variants[variant], className)}>
      {children}
    </span>
  )
}

// Webtoon Reader Component
const WebtoonReader = () => {
  const [currentEpisode, setCurrentEpisode] = useState(1)
  const episodes = [
    { id: 1, title: "병원 일상 에피소드 1", image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=600&fit=crop" },
    { id: 2, title: "응급실 이야기", image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400&h=600&fit=crop" },
  ]
  
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">의료 웹툰</h3>
        <Badge>에피소드 {currentEpisode}</Badge>
      </div>
      
      <div className="aspect-[3/4] bg-gray-100 rounded-lg mb-4 overflow-hidden">
        <img 
          src={episodes[currentEpisode - 1]?.image} 
          alt={episodes[currentEpisode - 1]?.title}
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="flex justify-between items-center">
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => setCurrentEpisode(Math.max(1, currentEpisode - 1))}
          disabled={currentEpisode === 1}
        >
          이전
        </Button>
        <span className="text-sm text-gray-600">{episodes[currentEpisode - 1]?.title}</span>
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => setCurrentEpisode(Math.min(episodes.length, currentEpisode + 1))}
          disabled={currentEpisode === episodes.length}
        >
          다음
        </Button>
      </div>
    </div>
  )
}

export default function ModernMedicalDesign() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const { scrollY } = useScroll()
  
  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50)
  })
  
  const services = [
    {
      id: 1,
      name: "응급 진료",
      description: "24시간 응급 의료 서비스",
      icon: <Activity className="w-8 h-8 text-teal-600" />
    },
    {
      id: 2,
      name: "수술",
      description: "첨단 수술 시술",
      icon: <Stethoscope className="w-8 h-8 text-teal-600" />
    },
    {
      id: 3,
      name: "진단",
      description: "최첨단 영상 진단",
      icon: <Shield className="w-8 h-8 text-teal-600" />
    },
    {
      id: 4,
      name: "재활",
      description: "포괄적인 회복 프로그램",
      icon: <Heart className="w-8 h-8 text-teal-600" />
    }
  ]
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Back to Home */}
      <Link href="/" className="fixed top-4 left-4 z-50">
        <Button variant="ghost" size="sm">
          <ChevronLeft className="w-4 h-4 mr-2" />
          쇼케이스로 돌아가기
        </Button>
      </Link>
      
      {/* Navigation */}
      <motion.nav
        className={cn(
          "fixed top-0 w-full z-40 transition-all duration-300",
          isScrolled ? "bg-white/95 backdrop-blur-md shadow-lg" : "bg-transparent"
        )}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center ml-32">
              <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <span className="ml-3 text-xl font-bold text-gray-900">메디케어+</span>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1 bg-white/10 backdrop-blur-xl rounded-full px-2 py-1 border border-gray-200/20">
              <a href="#home" className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-teal-600 hover:bg-white/50 rounded-full transition-all">
                홈
              </a>
              <a href="#services" className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-teal-600 hover:bg-white/50 rounded-full transition-all">
                진료 서비스
              </a>
              <a href="#webtoon" className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-teal-600 hover:bg-white/50 rounded-full transition-all">
                웹툰
              </a>
            </div>
            
            {/* CTA Button */}
            <div className="hidden md:flex items-center space-x-4">
              <Button>진료 예약</Button>
            </div>
            
            {/* Mobile menu button */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.nav>
      
      {/* Hero Section - Split Screen */}
      <section id="home" className="pt-16 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Badge className="mb-6">
                <Award className="w-4 h-4 mr-2" />
                수상 경력이 있는 헬스케어
              </Badge>
              
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                당신의 건강,
                <span className="text-teal-600"> 우리의 우선순위</span>
              </h1>
              
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                전문 의료진, 최첨단 시설, 그리고 따뜻한 진료로 
                세계 수준의 의료 서비스를 경험해보세요.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button size="lg">
                  <Calendar className="w-5 h-5 mr-2" />
                  진료 예약
                </Button>
                <Button variant="outline" size="lg">
                  <Phone className="w-5 h-5 mr-2" />
                  응급실: 119
                </Button>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-teal-600">50+</div>
                  <div className="text-sm text-gray-600">전문 의료진</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-teal-600">10k+</div>
                  <div className="text-sm text-gray-600">만족한 환자</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-teal-600">24/7</div>
                  <div className="text-sm text-gray-600">응급 진료</div>
                </div>
              </div>
            </motion.div>
            
            {/* Right Side - Webtoon Reader */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <WebtoonReader />
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              진료 서비스
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              모든 의료 요구를 충족하도록 설계된 포괄적인 헬스케어 서비스
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="p-6 text-center hover:shadow-xl transition-shadow group">
                  <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-teal-200 transition-colors">
                    {service.icon}
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{service.name}</h3>
                  <p className="text-gray-600 text-sm">{service.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-400">© 2024 메디케어+. 모든 권리 보호.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}