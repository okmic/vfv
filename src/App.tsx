import { useEffect, useState } from 'react'
import { Heart } from 'lucide-react'

const App = () => {
  const [showText, setShowText] = useState(false)
  const [showHeart, setShowHeart] = useState(false)
  const [showAnswers, setShowAnswers] = useState(false)
  const [showFinal, setShowFinal] = useState(false)

  useEffect(() => {
    const style = document.createElement('style')
    style.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Dancing+Script:wght@400;500;600;700&family=Great+Vibes&display=swap');
      
      @keyframes heartbeat {
        0% { 
          transform: scale(1);
          filter: drop-shadow(0 0 20px rgba(255, 255, 255, 0.3));
        }
        15% { 
          transform: scale(1.2);
          filter: drop-shadow(0 0 40px rgba(255, 107, 107, 0.8)) 
                  drop-shadow(0 0 60px rgba(236, 72, 153, 0.6));
        }
        30% { 
          transform: scale(0.95);
          filter: drop-shadow(0 0 15px rgba(255, 255, 255, 0.2));
        }
        45% { 
          transform: scale(1.15);
          filter: drop-shadow(0 0 35px rgba(255, 107, 107, 0.7)) 
                  drop-shadow(0 0 55px rgba(236, 72, 153, 0.5));
        }
        60% { 
          transform: scale(1);
          filter: drop-shadow(0 0 20px rgba(255, 255, 255, 0.3));
        }
        100% { 
          transform: scale(1);
          filter: drop-shadow(0 0 20px rgba(255, 255, 255, 0.3));
        }
      }

      @keyframes glowPulse {
        0%, 100% { 
          opacity: 0.4;
          transform: scale(1);
        }
        50% { 
          opacity: 0.8;
          transform: scale(1.05);
        }
      }

      @keyframes shimmer {
        0% { 
          background-position: -200% center;
          opacity: 0.3;
        }
        50% { 
          opacity: 0.7;
        }
        100% { 
          background-position: 200% center;
          opacity: 0.3;
        }
      }

      @keyframes drawLine {
        to {
          stroke-dashoffset: 0;
        }
      }

      @keyframes sparkle {
        0%, 100% { 
          opacity: 0;
          transform: scale(0) rotate(0deg);
        }
        50% { 
          opacity: 1;
          transform: scale(1) rotate(180deg);
        }
      }

      @keyframes textReveal {
        from {
          clip-path: inset(0 100% 0 0);
        }
        to {
          clip-path: inset(0 0 0 0);
        }
      }

      .font-elegant {
        font-family: 'Playfair Display', serif;
        font-weight: 500;
        letter-spacing: 1px;
      }

      .font-handwriting {
        font-family: 'Great Vibes', cursive;
        font-weight: 400;
        letter-spacing: 3px;
      }

      .font-answers {
        font-family: 'Dancing Script', cursive;
        font-weight: 600;
        letter-spacing: 1px;
      }
    `
    document.head.appendChild(style)

    setTimeout(() => setShowText(true), 1000)
    setTimeout(() => setShowHeart(true), 2500)
    setTimeout(() => setShowAnswers(true), 4000)
    setTimeout(() => setShowFinal(true), 6000)

    return () => {
      document.head.removeChild(style)
    }
  }, [])

  const answers = ['Да', 'Нет', 'Возможно']

  return (
    <div className="h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-rose-900 relative overflow-hidden">
      
      <div className="absolute inset-0">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
            style={{
              transform: `rotate(${i * 45}deg)`,
              animation: `shimmer 8s linear infinite ${i * 1}s`
            }}
          ></div>
        ))}
      </div>

      <div className="h-full flex flex-col items-center justify-center p-6 relative z-10">
        <div className={`w-full max-w-sm transition-all duration-1000 ${showText ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
          <h1 className="text-5xl font-elegant text-white/95 text-center tracking-wide mb-10 leading-tight">
            Люблю ли я тебя?
          </h1>
        </div>

        <div className="relative w-full max-w-sm space-y-3 mb-10">
          {answers.map((answer, index) => (
            <div 
              key={index}
              className={`relative transition-all duration-700 ${
                showAnswers ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
              }`}
              style={{transitionDelay: showAnswers ? `${index * 200}ms` : '0ms'}}
            >
              <div className="relative p-5 bg-gradient-to-r from-white/3 to-white/5 backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                
                <div className="relative flex items-center justify-center">
                  <span className="text-3xl font-answers text-white/40 line-through decoration-3 decoration-rose-500/60">
                    {answer}
                  </span>
                </div>
                
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg className="w-full h-full" viewBox="0 0 100 30" preserveAspectRatio="none">
                    <line 
                      x1="10" 
                      y1="15" 
                      x2="90" 
                      y2="15" 
                      stroke="url(#gradientLine)" 
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeDasharray="80"
                      strokeDashoffset="80"
                      style={{animation: showAnswers ? `drawLine 0.8s ease-out ${index * 0.3}s forwards` : 'none'}}
                    />
                    <defs>
                      <linearGradient id="gradientLine" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.8" />
                        <stop offset="50%" stopColor="#ec4899" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.8" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={`relative transition-all duration-1000 ${showHeart ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-48 h-48 bg-gradient-to-r from-rose-500/20 to-pink-500/20 rounded-full blur-2xl animate-glowPulse"></div>
          </div>
          
          <div className="relative animate-heartbeat" style={{animation: showHeart ? 'heartbeat 1.4s infinite' : 'none'}}>
            <Heart 
              className="w-40 h-40 text-white" 
              fill="currentColor"
            />
            
            {showHeart && [...Array(6)].map((_, i) => (
              <div
                key={i}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div
                  className="absolute w-2 h-2 bg-gradient-to-br from-yellow-300 to-amber-400 rounded-full animate-sparkle"
                  style={{
                    transform: `rotate(${i * 60}deg) translateX(110px)`,
                    animationDelay: `${i * 0.3}s`,
                    animationDuration: '2s'
                  }}
                ></div>
              </div>
            ))}
            
            {showHeart && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-48 h-48 border-2 border-rose-400/20 rounded-full animate-ping"></div>
              </div>
            )}
          </div>
        </div>

        <div className={`mt-10 transition-all duration-1000 ${showFinal ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-rose-500/10 via-pink-500/10 to-purple-500/10 rounded-full blur-xl"></div>
            
            <div className="relative">
              <h2 className="pt-[15px] font-handwriting text-7xl text-center bg-gradient-to-r from-rose-100 via-pink-100 to-rose-100 bg-clip-text text-transparent" 
                  style={{animation: showFinal ? 'textReveal 2s ease-out forwards' : 'none'}}>
                Всем сердцем!
              </h2>
              
              {showFinal && (
                <div className="mt-6">
                  <div 
                    className="h-1 w-48 mx-auto rounded-full"
                    style={{
                      background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.8), rgba(248,113,113,0.8), rgba(244,114,182,0.8), rgba(255,255,255,0.8), transparent)',
                      backgroundSize: '200% 100%',
                      animation: 'shimmer 3s infinite'
                    }}
                  ></div>
                  <div 
                    className="h-0.5 w-40 mx-auto rounded-full mt-2"
                    style={{
                      background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.6), rgba(236,72,153,0.6), rgba(168,85,247,0.6), rgba(255,255,255,0.6), transparent)',
                      backgroundSize: '200% 100%',
                      animation: 'shimmer 3s infinite 0.5s'
                    }}
                  ></div>
                </div>
              )}
            </div>
          </div>
          
          {showFinal && (
            <div className="mt-6 text-center">
              <p className="font-elegant text-white/50 text-lg tracking-wider">
                Каждое биение — это твое имя
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
