"use client"

import React, { useState } from "react"
import { motion } from "framer-motion"
import { Menu, X, Heart, Users, Award, BookOpen, ChevronRight, ChevronLeft } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

// Button Component
const Button = ({ children, variant = "primary", className = "", ...props }: any) => {
  const variants = {
    primary: "bg-coral-500 text-white hover:bg-coral-600",
    ghost: "text-gray-600 hover:bg-gray-100"
  } as const
  return (
    <button className={cn("px-4 py-2 rounded-lg transition-all", variants[variant as keyof typeof variants], className)} {...props}>
      {children}
    </button>
  )
}

export default function StorytellingDesign() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  
  const webtoonChapters = [
    {
      title: "제 1장: 진단",
      subtitle: "사라의 여정의 시작",
      description: "사라가 우리 심장내과를 처음 방문하는 여정을 함께 해보세요.",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=400&fit=crop",
    },
    {
      title: "제 2장: 희망 찾기",
      subtitle: "치료와 회복",
      description: "다학제 팀이 어떻게 개인 맞춤형 치료 계획을 만들었는지 알아보세요.",
      image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=600&h=400&fit=crop",
    },
  ]
  
  return (
    <div className="min-h-screen bg-white">
      <style jsx global>{`
        :root {
          --coral: #ff7f7f;
          --navy: #1e3a8a;
        }
      `}</style>
      
      {/* Back Button */}
      <Link href="/" className="fixed top-4 left-4 z-50">
        <Button variant="ghost">
          <ChevronLeft className="w-4 h-4 mr-2" />
          쇼케이스로 돌아가기
        </Button>
      </Link>
      
      {/* Header */}
      <header className="fixed top-0 w-full z-40 bg-white/95 backdrop-blur-sm border-b">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => setDrawerOpen(true)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Menu className="w-6 h-6" style={{ color: "#1e3a8a" }} />
          </button>
          
          <motion.h1 
            className="text-2xl font-bold"
            style={{ fontFamily: "'Georgia', 'Times New Roman', serif", color: "#ff7f7f" }}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            치유 이야기
          </motion.h1>
          
          <div className="w-10" />
        </div>
      </header>
      
      {/* Side Drawer */}
      {drawerOpen && (
        <>
          <div className="fixed inset-0 z-50 bg-black/50" onClick={() => setDrawerOpen(false)} />
          <div className="fixed top-0 left-0 h-full w-80 bg-white z-50 transform transition-transform duration-300">
            <div className="p-6">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-bold" style={{ fontFamily: "'Georgia', 'Times New Roman', serif", color: "#ff7f7f" }}>
                  내비게이션
                </h2>
                <button onClick={() => setDrawerOpen(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <nav className="space-y-4">
                {["환자 이야기", "의료진 소개", "진료 서비스", "건강 저널"].map((item) => (
                  <a key={item} href="#" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 transition-colors">
                    <span className="font-medium">{item}</span>
                    <ChevronRight className="w-4 h-4 ml-auto" />
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </>
      )}
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden pt-16">
        <div className="relative z-10 text-center px-6">
          <motion.h1
            className="text-6xl font-bold mb-6"
            style={{ fontFamily: "'Georgia', 'Times New Roman', serif", color: "#ff7f7f" }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            치유 이야기
          </motion.h1>
          
          <motion.p
            className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed"
            style={{ fontFamily: "'Georgia', 'Times New Roman', serif", color: "#1e3a8a" }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            모든 환자의 여정이 희망, 회복력, 그리고 치유의 이야기가 되는 곳.
          </motion.p>
        </div>
      </section>
      
      {/* Webtoon Chapters */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16" style={{ fontFamily: "'Georgia', 'Times New Roman', serif", color: "#ff7f7f" }}>
            환자 여정 연대기
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {webtoonChapters.map((chapter, index) => (
              <motion.div
                key={index}
                className="group cursor-pointer"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                <div className="relative overflow-hidden rounded-lg mb-4">
                  <img
                    src={chapter.image}
                    alt={chapter.title}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-lg font-bold mb-1" style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}>
                      {chapter.title}
                    </h3>
                    <p className="text-sm opacity-90">{chapter.subtitle}</p>
                  </div>
                </div>
                
                <p className="text-gray-600 leading-relaxed">
                  {chapter.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="py-12 px-6 border-t">
        <div className="container mx-auto text-center">
          <h3 className="text-xl font-bold mb-4" style={{ fontFamily: "'Georgia', 'Times New Roman', serif", color: "#ff7f7f" }}>
            치유 이야기 Medical Center
          </h3>
          <p className="text-gray-600">
            모든 이야기가 소중하고, 모든 환자가 희망을 찾는 곳.
          </p>
        </div>
      </footer>
    </div>
  )
}