import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Users, Target, Lightbulb, Cog, Star, TrendingUp, MapPin, Calendar, Award } from 'lucide-react';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion, AnimatePresence, useAnimation } from 'motion/react';

const QRCode = () => (
  <svg width="120" height="120" viewBox="0 0 120 120" className="bg-white p-2 rounded-lg">
    <rect width="120" height="120" fill="white"/>
    <g fill="black">
      {/* QR Code pattern - simplified version */}
      <rect x="8" y="8" width="24" height="24" fill="black"/>
      <rect x="12" y="12" width="16" height="16" fill="white"/>
      <rect x="16" y="16" width="8" height="8" fill="black"/>
      
      <rect x="88" y="8" width="24" height="24" fill="black"/>
      <rect x="92" y="12" width="16" height="16" fill="white"/>
      <rect x="96" y="16" width="8" height="8" fill="black"/>
      
      <rect x="8" y="88" width="24" height="24" fill="black"/>
      <rect x="12" y="92" width="16" height="16" fill="white"/>
      <rect x="16" y="96" width="8" height="8" fill="black"/>
      
      {/* Data pattern */}
      <rect x="40" y="16" width="4" height="4" fill="black"/>
      <rect x="48" y="16" width="4" height="4" fill="black"/>
      <rect x="56" y="16" width="4" height="4" fill="black"/>
      <rect x="64" y="16" width="4" height="4" fill="black"/>
      <rect x="72" y="16" width="4" height="4" fill="black"/>
      
      <rect x="16" y="40" width="4" height="4" fill="black"/>
      <rect x="24" y="40" width="4" height="4" fill="black"/>
      <rect x="32" y="40" width="4" height="4" fill="black"/>
      
      <rect x="40" y="40" width="4" height="4" fill="black"/>
      <rect x="56" y="40" width="4" height="4" fill="black"/>
      <rect x="64" y="40" width="4" height="4" fill="black"/>
      <rect x="80" y="40" width="4" height="4" fill="black"/>
      <rect x="96" y="40" width="4" height="4" fill="black"/>
      
      <rect x="40" y="48" width="4" height="4" fill="black"/>
      <rect x="48" y="48" width="4" height="4" fill="black"/>
      <rect x="72" y="48" width="4" height="4" fill="black"/>
      <rect x="88" y="48" width="4" height="4" fill="black"/>
      
      <rect x="24" y="56" width="4" height="4" fill="black"/>
      <rect x="32" y="56" width="4" height="4" fill="black"/>
      <rect x="48" y="56" width="4" height="4" fill="black"/>
      <rect x="56" y="56" width="4" height="4" fill="black"/>
      <rect x="72" y="56" width="4" height="4" fill="black"/>
      <rect x="96" y="56" width="4" height="4" fill="black"/>
      
      <rect x="16" y="64" width="4" height="4" fill="black"/>
      <rect x="32" y="64" width="4" height="4" fill="black"/>
      <rect x="56" y="64" width="4" height="4" fill="black"/>
      <rect x="80" y="64" width="4" height="4" fill="black"/>
      <rect x="88" y="64" width="4" height="4" fill="black"/>
      
      <rect x="40" y="72" width="4" height="4" fill="black"/>
      <rect x="64" y="72" width="4" height="4" fill="black"/>
      <rect x="96" y="72" width="4" height="4" fill="black"/>
      
      <rect x="40" y="96" width="4" height="4" fill="black"/>
      <rect x="48" y="96" width="4" height="4" fill="black"/>
      <rect x="56" y="96" width="4" height="4" fill="black"/>
      <rect x="72" y="96" width="4" height="4" fill="black"/>
      <rect x="88" y="96" width="4" height="4" fill="black"/>
      <rect x="96" y="96" width="4" height="4" fill="black"/>
    </g>
  </svg>
);

// Special animated title component for the main slide
const AnimatedTitle = () => {
  const [showTransition, setShowTransition] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTransition(true);
    }, 3000); // Show transition after 3 seconds
    
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="text-center space-y-6">
      <AnimatePresence mode="wait">
        {!showTransition ? (
          <motion.div
            key="original"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, y: -20 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <AnimatedText className="text-8xl tracking-tight font-[300]" delay={0.2}>
              Next Gen{" "}
              <span className="text-[#CC071E]">SUPER</span>
              market
            </AnimatedText>
          </motion.div>
        ) : (
          <motion.div
            key="transition"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="space-y-4"
          >
            <AnimatedText className="text-8xl tracking-tight font-[300]" delay={0.2}>
              <span className="text-[#CC071E]">SUPER</span>{" "}
              <span className="text-[#CC071E]">REWE</span>
            </AnimatedText>
            <motion.p 
              className="text-2xl opacity-70 font-[400]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ delay: 0.6 }}
            >
              Digital Twin IoT Platform
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
      
      {!showTransition && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <AnimatedText className="text-3xl opacity-80 font-[300]" delay={0.8}>
            Intelligent Facility Management
          </AnimatedText>
        </motion.div>
      )}
    </div>
  );
};

const slides = [
  // Swapped: Problem slide is now first (id 1)
  {
    id: 1,
    type: 'problem',
    title: 'The Technician Challenge',
    content: [
      'Incomprehensible API error messages delay repairs',
      'Technicians waste time locating faulty equipment',
      'No clear visibility of which spare parts are needed',
      'Device failures disrupt store operations unexpectedly'
    ],
    icon: Target,
    bgColor: 'bg-white',
    textColor: 'text-black'
  },
  // Title slide moved to second position (id 2)
  {
    id: 2,
    type: 'title',
    title: 'Next Gen SUPERmarket',
    subtitle: 'Revolutionizing Retail Experience',
    author: 'Team Internet',
    bgColor: 'bg-black',
    textColor: 'text-white'
  },
  {
    id: 3,
    type: 'how-it-works',
    title: 'How It Works',
    steps: [

    ],
    bgColor: 'bg-white',
    textColor: 'text-black'
  },
  {
    id: 4,
    type: 'solution',
    title: 'SUPER REWE Digital Twin',
    subtitle: 'Intelligent IoT monitoring for technicians',
    features: [
      'Real-time device monitoring dashboard with AI alerts',
      '2D/3D supermarket visualization and localization',
      'VLM-powered error analysis and suggestion',
      'Long term maintenance optimization and predictive insights'
    ],
    bgColor: 'bg-[#CC071E]',
    textColor: 'text-white'
  },
  {
    id: 5,
    type: 'differentiator',
    title: 'What Makes It Special',
    features: [
      { title: 'Integrated VLM', desc: 'Data aquisition, localization routing, smart suggestions' },
      { title: 'Scalability', desc: 'Add stores and devices seamlessly' },
      { title: 'Optimization of store devices', desc: 'Maximizes efficiency and reduces downtime' },
      { title: 'Smart error handling', desc: 'Saves from overwhelming troubleshooting efforts' }
    ],
    icon: Star,
    bgColor: 'bg-black',
    textColor: 'text-white'
  },
  {
    id: 6,
    type: 'impact',
    title: 'Impact & Benefits',
    stats: [
      { value: '65%', label: 'Faster issue resolution time' },
      { value: '80%', label: 'Reduction in diagnostic errors' },
      { value: '45%', label: 'Lower maintenance costs' },
      { value: '90%', label: 'Improved equipment uptime' }
    ],
    bgColor: 'bg-[#CC071E]',
    textColor: 'text-white'
  },
  {
    id: 7,
    type: 'market',
    title: 'Market & Users',
    segments: [
      { title: 'REWE Technicians', size: '2,500+ maintenance staff', desc: 'Field service engineers across Germany' },
      { title: 'Store Managers', size: '3,300+ REWE locations', desc: 'Need real-time equipment visibility' },
      { title: 'Facility Management', size: '€500M annual maintenance', desc: 'Optimize operational efficiency' },
      { title: 'Retail IoT Market', size: '€12B by 2027', desc: 'Growing demand for smart infrastructure' }
    ],
    bgColor: 'bg-white',
    textColor: 'text-black'
  },
  {
    id: 8,
    type: 'roadmap',
    title: 'Roadmap & What\'s Next',
    phases: [
      { phase: 'Q4 2026', title: 'Pilot Program', desc: 'Deploy in 5 REWE stores with IoT sensors' },
      { phase: 'Q1 2026', title: 'Local VLM establishment', desc: 'Set up local VLM instances for secure data processing' },
      { phase: 'Q2 2025', title: 'Scale Deployment', desc: '50 stores with full Digital Twin system' },
      { phase: 'Q3 2025', title: 'Chain Integration', desc: 'Roll out across all REWE locations' }
    ],
    bgColor: 'bg-black',
    textColor: 'text-white'
  },
  {
    id: 9,
    type: 'team',
    title: 'Our Team',
    members: [
      { name: 'Manish Saini', role: 'Robotics and AI Expert', exp: 'Ex-Volks wagen, 8+ years of experience' },
      { name: 'Tung Nguyen', role: 'Full Stack Engineer', exp: 'Web development specialist, 5+ years of experience' },
      { name: 'Niclas Hildner', role: 'AI Expert', exp: 'AI research and implementation, 5+ years' },
      { name: 'Lucas Frota', role: 'Full Stack Developer', exp: 'Consulting and banking Expert, 3+ years' },
      { name: 'Kathapet Nawongs', role: 'AI Specialist', exp: '2+ years in AI and machine learning' }

    ],
    bgColor: 'bg-[#CC071E]',
    textColor: 'text-white'
  },
  {
    id: 10,
    type: 'closing',
    title: 'One More Thing...',
    subtitle: 'The future of facility management is here',
    cta: 'Experience SUPER REWE Digital Twin',
    vision: 'Empowering technicians with AI-driven insights for smarter, faster maintenance',
    bgColor: 'bg-black',
    textColor: 'text-white'
  }
];

// Animation variants for Apple-style transitions
const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '100%' : '-100%',
    opacity: 0,
    scale: 0.95,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? '-100%' : '100%',
    opacity: 0,
    scale: 0.95,
  }),
};

const textVariants = {
  hidden: { 
    opacity: 0, 
    y: 20,
    scale: 0.95
  },
  visible: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94], // Apple's easing curve
    }
  }
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    }
  }
};

const listItemVariants = {
  hidden: { 
    opacity: 0, 
    x: -20,
    scale: 0.95
  },
  visible: { 
    opacity: 1, 
    x: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94],
    }
  }
};

// Special Challenge Slide Component
const TheChallengeSlide = () => {
  return (
    <motion.div 
      className="relative h-full overflow-hidden flex flex-col items-center justify-center"
      initial="hidden"
      animate="visible"
    >
      {/* "The Core Problem" - Direct dramatic entrance */}
      <motion.div
        className="text-center"
        initial={{ 
          opacity: 0, 
          scale: 0.1, 
          rotateX: -90,
          filter: "blur(30px)"
        }}
        animate={{ 
          opacity: 1,
          scale: 1,
          rotateX: 0,
          filter: "blur(0px)"
        }}
        transition={{
          delay: 0.4,
          duration: 2,
          ease: [0.23, 1, 0.320, 1],
          type: "spring",
          stiffness: 150,
          damping: 15
        }}
        style={{
          transformOrigin: 'center center',
          perspective: '1000px'
        }}
      >
        {/* Multiple dramatic glow effects */}
        <motion.div
          className="absolute inset-0 bg-[#CC071E] rounded-full opacity-30"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ 
            scale: [0, 3, 2, 3.5, 2.5],
            opacity: [0, 0.4, 0.1, 0.5, 0.3]
          }}
          transition={{
            delay: 1.5,
            duration: 4,
            ease: "easeOut",
            repeat: Infinity,
            repeatType: "reverse",
            repeatDelay: 1
          }}
          style={{
            filter: "blur(80px)",
            zIndex: -1
          }}
        />
        
        {/* Pulsing border effect */}
        <motion.div
          className="absolute inset-0 border-4 border-[#CC071E] rounded-2xl opacity-60"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ 
            scale: [0.8, 1.4, 1.1, 1.5, 1.2],
            opacity: [0, 0.8, 0.2, 0.9, 0.4]
          }}
          transition={{
            delay: 2,
            duration: 3,
            ease: "easeOut",
            repeat: Infinity,
            repeatDelay: 2
          }}
        />

        {/* Secondary glow ring */}
        <motion.div
          className="absolute inset-0 bg-[#CC071E] rounded-full opacity-20"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ 
            scale: [0, 4, 3, 5, 3.5],
            opacity: [0, 0.2, 0.05, 0.3, 0.1]
          }}
          transition={{
            delay: 2.5,
            duration: 5,
            ease: "easeOut",
            repeat: Infinity,
            repeatType: "reverse",
            repeatDelay: 1.5
          }}
          style={{
            filter: "blur(100px)",
            zIndex: -2
          }}
        />
        
        <motion.span
          className="relative z-10 text-[12rem] font-[100] text-[#CC071E] block leading-none tracking-tight"
          initial={{ opacity: 0, letterSpacing: "20px" }}
          animate={{ 
            opacity: 1, 
            letterSpacing: "3px"
          }}
          transition={{
            delay: 1.2,
            duration: 2.5,
            ease: "easeOut"
          }}
        >
          The Core Problem
        </motion.span>
      </motion.div>

      {/* Subtitle appears after the main text */}
      <motion.div
        className="absolute bottom-20 left-1/2 transform -translate-x-1/2 text-center"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 0.8, y: 0 }}
        transition={{
          delay: 3.5, // After "The Core Problem" fully appears
          duration: 1.5,
          ease: [0.25, 0.46, 0.45, 0.94]
        }}
      >
        <p className="text-3xl font-[300] max-w-3xl">
          When technology fails, every second of confusion costs operations
        </p>
      </motion.div>
    </motion.div>
  );
};

// Component for animated text with word-by-word animation
const AnimatedText = ({ children, className = "", delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) => {
  // Check if children is a string, if so, split it into words
  if (typeof children === 'string') {
    const words = children.split(' ');
    
    return (
      <motion.div 
        className={className}
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.08,
              delayChildren: delay,
            }
          }
        }}
      >
        {words.map((word, index) => (
          <motion.span
            key={index}
            variants={{
              hidden: { 
                opacity: 0, 
                y: 20,
                scale: 0.8
              },
              visible: { 
                opacity: 1, 
                y: 0,
                scale: 1,
                transition: {
                  duration: 0.6,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }
              }
            }}
            className="inline-block mr-2"
          >
            {word}
          </motion.span>
        ))}
      </motion.div>
    );
  }

  // If children is JSX, return it wrapped with motion animation
  return (
    <motion.div 
      className={className}
      initial={{
        opacity: 0, 
        y: 20,
        scale: 0.8
      }}
      animate={{
        opacity: 1, 
        y: 0,
        scale: 1,
        transition: {
          duration: 0.6,
          ease: [0.25, 0.46, 0.45, 0.94],
          delay: delay
        }
      }}
    >
      {children}
    </motion.div>
  );
};

export default function PitchDeck() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = () => {
    setDirection(1);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index: number) => {
    setDirection(index > currentSlide ? 1 : -1);
    setCurrentSlide(index);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  const slide = slides[currentSlide];

  const renderSlideContent = () => {
    switch (slide.type) {
      case 'title':
        return (
          <motion.div 
            className="flex flex-col items-center justify-center h-full space-y-8"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <AnimatedTitle />
            <motion.div 
              className="text-xl opacity-60 mt-16 font-[400]"
              variants={textVariants}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 2 }}
            >
              {slide.author}
            </motion.div>
          </motion.div>
        );

      case 'problem':
        return <TheChallengeSlide />;

      case 'solution':
        return (
          <motion.div 
            className="flex flex-col justify-center h-full max-w-5xl mx-auto"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <div className="text-center space-y-8 mb-16">
              <motion.div variants={textVariants}>
                <AnimatedText className="text-6xl tracking-tight font-[300]">
                  {slide.title}
                </AnimatedText>
              </motion.div>
              <motion.div variants={textVariants}>
                <AnimatedText className="text-3xl opacity-90 font-[300]" delay={0.4}>
                  {slide.subtitle}
                </AnimatedText>
              </motion.div>
            </div>
            <motion.div 
              className="grid grid-cols-2 gap-8"
              variants={staggerContainer}
            >
              {slide.features?.map((feature, index) => (
                <motion.div 
                  key={index} 
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-8"
                  variants={listItemVariants}
                  whileHover={{ 
                    scale: 1.02,
                    transition: { type: "spring", stiffness: 300 }
                  }}
                >
                  <motion.div 
                    className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-4"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ 
                      delay: 0.8 + index * 0.1,
                      type: "spring",
                      stiffness: 300
                    }}
                  >
                    <div className="w-6 h-6 bg-[#CC071E] rounded"></div>
                  </motion.div>
                  <AnimatedText className="text-xl font-[400]" delay={0.9 + index * 0.1}>
                    {feature}
                  </AnimatedText>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        );

      case 'how-it-works':
        return (
          <motion.div 
            className="flex flex-col justify-center h-full max-w-5xl mx-auto"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div variants={textVariants}>
              <AnimatedText className="text-6xl tracking-tight text-center mb-16 font-[300]">
                {slide.title}
              </AnimatedText>
            </motion.div>
            <motion.div 
              className="grid grid-cols-2 gap-12"
              variants={staggerContainer}
            >
              {slide.steps?.map((step, index) => (
                <motion.div 
                  key={index} 
                  className="flex items-start space-x-6"
                  variants={listItemVariants}
                  whileHover={{ x: 10 }}
                >
                  <motion.div 
                    className="w-16 h-16 bg-[#CC071E] rounded-2xl flex items-center justify-center flex-shrink-0"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ 
                      delay: 0.6 + index * 0.1,
                      type: "spring",
                      stiffness: 300
                    }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <span className="text-white text-xl font-[600]">{step.number}</span>
                  </motion.div>
                  <AnimatedText className="text-2xl pt-3 font-[300]" delay={0.7 + index * 0.1}>
                    {step.text}
                  </AnimatedText>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        );

      case 'differentiator':
        return (
          <motion.div 
            className="flex flex-col justify-center h-full max-w-6xl mx-auto"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div 
              className="flex items-center space-x-4 mb-16 justify-center"
              variants={textVariants}
            >
              <motion.div 
                className="w-16 h-16 bg-[#CC071E] rounded-2xl flex items-center justify-center"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.3, type: "spring", stiffness: 300 }}
                whileHover={{ scale: 1.05, rotate: 5 }}
              >
                <Star className="w-8 h-8 text-white" />
              </motion.div>
              <AnimatedText className="text-6xl tracking-tight font-[300]" delay={0.4}>
                {slide.title}
              </AnimatedText>
            </motion.div>
            <motion.div 
              className="grid grid-cols-2 gap-8"
              variants={staggerContainer}
            >
              {slide.features?.map((feature, index) => (
                <motion.div 
                  key={index} 
                  className="space-y-4"
                  variants={listItemVariants}
                  whileHover={{ x: 10 }}
                >
                  <AnimatedText className="text-2xl text-[#CC071E] font-[500]" delay={0.6 + index * 0.1}>
                    {feature.title}
                  </AnimatedText>
                  <AnimatedText className="text-xl opacity-80 font-[300]" delay={0.8 + index * 0.1}>
                    {feature.desc}
                  </AnimatedText>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        );

      case 'impact':
        return (
          <motion.div 
            className="flex flex-col justify-center h-full max-w-6xl mx-auto"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div variants={textVariants}>
              <AnimatedText className="text-6xl tracking-tight text-center mb-16 font-[300]">
                {slide.title}
              </AnimatedText>
            </motion.div>
            <motion.div 
              className="grid grid-cols-2 gap-12"
              variants={staggerContainer}
            >
              {slide.stats?.map((stat, index) => (
                <motion.div 
                  key={index} 
                  className="text-center space-y-4"
                  variants={listItemVariants}
                  whileHover={{ scale: 1.05 }}
                >
                  <motion.div 
                    className="text-8xl tracking-tight font-[200]"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ 
                      delay: 0.5 + index * 0.1,
                      type: "spring",
                      stiffness: 300,
                      damping: 20
                    }}
                  >
                    {stat.value}
                  </motion.div>
                  <AnimatedText className="text-2xl opacity-80 font-[400]" delay={0.7 + index * 0.1}>
                    {stat.label}
                  </AnimatedText>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        );

      case 'market':
        return (
          <motion.div 
            className="flex flex-col justify-center h-full max-w-6xl mx-auto"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div variants={textVariants}>
              <AnimatedText className="text-6xl tracking-tight text-center mb-16 font-[300]">
                {slide.title}
              </AnimatedText>
            </motion.div>
            <motion.div 
              className="grid grid-cols-2 gap-8"
              variants={staggerContainer}
            >
              {slide.segments?.map((segment, index) => (
                <motion.div 
                  key={index} 
                  className="bg-gray-50 rounded-2xl p-8 space-y-4"
                  variants={listItemVariants}
                  whileHover={{ 
                    scale: 1.02,
                    y: -5,
                    transition: { type: "spring", stiffness: 300 }
                  }}
                >
                  <AnimatedText className="text-2xl text-[#CC071E] font-[500]" delay={0.4 + index * 0.1}>
                    {segment.title}
                  </AnimatedText>
                  <motion.p 
                    className="text-xl opacity-60 font-[400]"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 0.6, y: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                  >
                    {segment.size}
                  </motion.p>
                  <AnimatedText className="text-lg font-[300]" delay={0.7 + index * 0.1}>
                    {segment.desc}
                  </AnimatedText>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        );

      case 'roadmap':
        return (
          <motion.div 
            className="flex flex-col justify-center h-full max-w-5xl mx-auto"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div variants={textVariants}>
              <AnimatedText className="text-6xl tracking-tight text-center mb-16 font-[300]">
                {slide.title}
              </AnimatedText>
            </motion.div>
            <motion.div 
              className="space-y-8"
              variants={staggerContainer}
            >
              {slide.phases?.map((phase, index) => (
                <motion.div 
                  key={index} 
                  className="flex items-center space-x-8 bg-white/5 rounded-2xl p-6"
                  variants={listItemVariants}
                  whileHover={{ 
                    x: 10,
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                    transition: { type: "spring", stiffness: 300 }
                  }}
                >
                  <motion.div 
                    className="text-[#CC071E] text-xl min-w-24 font-[600]"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                  >
                    {phase.phase}
                  </motion.div>
                  <div className="space-y-2">
                    <AnimatedText className="text-2xl font-[500]" delay={0.5 + index * 0.1}>
                      {phase.title}
                    </AnimatedText>
                    <AnimatedText className="text-lg opacity-70 font-[300]" delay={0.6 + index * 0.1}>
                      {phase.desc}
                    </AnimatedText>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        );

      case 'team':
        return (
          <motion.div 
            className="flex flex-col justify-center h-full max-w-6xl mx-auto"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div variants={textVariants}>
              <AnimatedText className="text-6xl tracking-tight text-center mb-16 font-[300]">
                {slide.title}
              </AnimatedText>
            </motion.div>
            <motion.div 
              className="grid grid-cols-2 gap-8"
              variants={staggerContainer}
            >
              {slide.members?.map((member, index) => (
                <motion.div 
                  key={index} 
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 space-y-4"
                  variants={listItemVariants}
                  whileHover={{ 
                    scale: 1.02,
                    backgroundColor: "rgba(255, 255, 255, 0.15)",
                    transition: { type: "spring", stiffness: 300 }
                  }}
                >
                  <AnimatedText className="text-2xl font-[500]" delay={0.4 + index * 0.1}>
                    {member.name}
                  </AnimatedText>
                  <motion.p 
                    className="text-xl text-white/80 font-[400]"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 0.8, y: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                  >
                    {member.role}
                  </motion.p>
                  <AnimatedText className="text-lg opacity-70 font-[300]" delay={0.7 + index * 0.1}>
                    {member.exp}
                  </AnimatedText>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        );

      case 'closing':
        return (
          <motion.div 
            className="flex flex-col items-center justify-center h-full space-y-12"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <div className="text-center space-y-8">
              <motion.div variants={textVariants}>
                <AnimatedText className="text-7xl tracking-tight font-[300]">
                  {slide.title}
                </AnimatedText>
              </motion.div>
              <motion.div variants={textVariants}>
                <AnimatedText className="text-3xl opacity-80 max-w-4xl font-[300]" delay={0.6}>
                  {slide.subtitle}
                </AnimatedText>
              </motion.div>
            </div>
            
            <motion.div 
              className="flex flex-col items-center space-y-8"
              variants={textVariants}
            >
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ 
                  delay: 1.2,
                  type: "spring",
                  stiffness: 300,
                  damping: 20
                }}
                whileHover={{ 
                  scale: 1.05,
                  transition: { type: "spring", stiffness: 400 }
                }}
              >
                <QRCode />
              </motion.div>
              <motion.div 
                className="text-center space-y-4"
                variants={textVariants}
              >
                <AnimatedText className="text-2xl text-[#CC071E] font-[500]" delay={1.4}>
                  {slide.cta}
                </AnimatedText>
                <motion.p 
                  className="text-lg opacity-60 font-[400]"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.6 }}
                  transition={{ delay: 1.6 }}
                >
                  Scan to visit our web app
                </motion.p>
              </motion.div>
            </motion.div>
            
            <motion.div variants={textVariants}>
              <AnimatedText className="text-xl opacity-60 text-center max-w-3xl mt-8 font-[400]" delay={1.8}>
                {slide.vision}
              </AnimatedText>
            </motion.div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <motion.div 
      className={`min-h-screen ${slide.bgColor} ${slide.textColor}`}
      animate={{ 
        backgroundColor: slide.bgColor === 'bg-black' ? '#000000' : 
                        slide.bgColor === 'bg-white' ? '#ffffff' : '#CC071E'
      }}
      transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {/* Slide Content */}
      <div className="px-16 py-12 h-screen overflow-hidden">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.4 },
              scale: { duration: 0.4 }
            }}
            className="h-full"
          >
            {renderSlideContent()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <motion.div 
        className="fixed bottom-8 left-1/2 transform -translate-x-1/2 flex items-center space-x-4 bg-black/20 backdrop-blur-md rounded-full px-6 py-3"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 300 }}
      >
        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <Button
            variant="ghost"
            size="sm"
            onClick={prevSlide}
            className="text-white hover:bg-white/20 p-2"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>
        </motion.div>
        
        <div className="flex space-x-2">
          {slides.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentSlide ? 'bg-[#CC071E] w-6' : 'bg-white/40'
              }`}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.8 }}
              animate={{
                scale: index === currentSlide ? 1 : 0.8,
                opacity: index === currentSlide ? 1 : 0.6
              }}
            />
          ))}
        </div>
        
        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <Button
            variant="ghost"
            size="sm"
            onClick={nextSlide}
            className="text-white hover:bg-white/20 p-2"
          >
            <ChevronRight className="w-5 h-5" />
          </Button>
        </motion.div>
      </motion.div>

      {/* Slide Counter */}
      <motion.div 
        className="fixed top-8 right-8 text-sm opacity-60 font-[400]"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 0.6 }}
        transition={{ delay: 0.8, type: "spring", stiffness: 300 }}
      >
        {currentSlide + 1} / {slides.length}
      </motion.div>
    </motion.div>
  );
}