import React, { useEffect, useState, useRef, forwardRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, ContactShadows, Stars, Sparkles, Cloud } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import HTMLFlipBook from 'react-pageflip';
import { fetchAllStories } from './api/storyService';
import { BookOpen, Sparkles as SparkleIcon, Feather, ArrowLeft } from 'lucide-react';
import Story3DEffects from './components/Story3DEffects';

// === BACKGROUND SCENE (Behind the Book) ===
function BackgroundScene() {
  const dustRef = useRef();
  
  useFrame((state) => {
    if (dustRef.current) {
      dustRef.current.rotation.y = state.clock.elapsedTime * 0.05;
      dustRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.5;
    }
  });

  return (
    <>
      <ambientLight intensity={0.8} color="#ffe8cc" />
      <spotLight position={[10, 20, 10]} angle={0.3} penumbra={1} intensity={2} castShadow color="#ffedd6" />
      
      {/* Warm library dust */}
      <Float speed={1} rotationIntensity={0.5} floatIntensity={1}>
        <group ref={dustRef}>
          {[...Array(30)].map((_, i) => (
            <mesh 
              key={i} 
              position={[(Math.random() - 0.5) * 20, (Math.random() - 0.5) * 20, (Math.random() - 0.5) * 10 - 5]}
            >
              <sphereGeometry args={[0.02, 8, 8]} />
              <meshBasicMaterial color="#ffcca8" transparent opacity={Math.random() * 0.3 + 0.1} />
            </mesh>
          ))}
        </group>
      </Float>
      <ContactShadows position={[0, -4, 0]} opacity={0.6} scale={20} blur={2.5} far={4} color="#1a120b" />
    </>
  );
}

// === FOREGROUND SCENE (Bursting out of the pages) ===
function ForegroundScene({ genre }) {
  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      // Gentle floating animation for the entire particle system
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.2;
    }
  });

  if (!genre) return null;

  return (
    <group ref={groupRef} position={[0, 0, 2]}>
      {/* Sci-Fi: Floating Stars/Holographic dust */}
      {genre === 'Science Fiction' && (
        <Stars radius={5} depth={10} count={1000} factor={6} saturation={1} fade speed={2} />
      )}

      {/* Fantasy / Children / Romance: Magical Sparkles */}
      {(genre === 'Fantasy' || genre === "Children's Story" || genre === "Romance") && (
        <Sparkles count={150} scale={12} size={6} speed={0.4} opacity={0.8} color={genre === 'Romance' ? "#ff9ff3" : "#feca57"} />
      )}

      {/* Horror / Mystery / Thriller: Creepy Fog & Ash */}
      {(genre === 'Horror' || genre === 'Mystery' || genre === 'Thriller') && (
        <>
          <Cloud opacity={0.3} speed={0.4} width={10} depth={1.5} segments={20} color="#341f97" position={[0, -2, -2]} />
          <Sparkles count={50} scale={10} size={10} speed={0.1} opacity={0.5} color="#000000" />
        </>
      )}

      {/* Adventure / Comedy: Floating light particles */}
      {(genre === 'Adventure' || genre === 'Comedy' || genre === 'Slice of Life') && (
        <Sparkles count={80} scale={10} size={4} speed={0.6} opacity={0.6} color="#1dd1a1" />
      )}
    </group>
  );
}

// === FORWARD REF PAGE FOR FLIPBOOK ===
const Page = forwardRef((props, ref) => {
  return (
    <div className={`page relative overflow-hidden ${props.isHard ? '--hard' : ''}`} ref={ref} data-density={props.isHard ? "hard" : "soft"}>
      <div className="p-10 md:p-14 h-full flex flex-col justify-center relative z-10">
        {props.children}
      </div>
      {!props.isHard && (
        <div className="absolute bottom-6 w-full text-center text-sm font-serif opacity-40">
          - {props.number} -
        </div>
      )}
    </div>
  );
});

export default function App() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBook, setSelectedBook] = useState(null);
  const [bookOpened, setBookOpened] = useState(false);
  
  const bookRef = useRef();
  const scrollTimeout = useRef(null);

  useEffect(() => {
    async function loadStories() {
      const data = await fetchAllStories();
      setStories(data);
      setTimeout(() => setLoading(false), 800); 
    }
    loadStories();
  }, []);

  // Handle Scroll to flip pages naturally inside the book view
  useEffect(() => {
    const handleWheel = (e) => {
      if (!selectedBook || !bookRef.current) return;
      
      if (scrollTimeout.current) return;
      scrollTimeout.current = setTimeout(() => {
        scrollTimeout.current = null;
      }, 500); // Faster, smoother flip cooldown

      if (e.deltaY > 0) {
        bookRef.current.pageFlip().flipNext();
      } else if (e.deltaY < 0) {
        bookRef.current.pageFlip().flipPrev();
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [selectedBook]);

  if (loading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-[#2c1e16] text-[#f4ecd8]">
        <motion.div 
          animate={{ opacity: [0.5, 1, 0.5], scale: [0.95, 1, 0.95] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="text-2xl font-serif italic tracking-wider flex flex-col items-center gap-4"
        >
          <BookOpen size={48} className="opacity-80" /> 
          <span>Entering Library...</span>
        </motion.div>
      </div>
    );
  }

  // Easing curve for buttery smooth transitions
  const springTransition = { type: "spring", damping: 25, stiffness: 120 };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#2c1e16]">
      
      {/* 3D BACKGROUND (Behind Everything) */}
      <div className="fixed inset-0 z-0 opacity-80 pointer-events-none">
        <Canvas camera={{ position: [0, 0, 8], fov: 60 }} style={{ pointerEvents: 'none' }}>
          <BackgroundScene />
        </Canvas>
      </div>

      {/* 3D FOREGROUND (Procedural objects bursting out of the book) */}
      <div className="fixed inset-0 z-50 pointer-events-none" style={{ opacity: bookOpened ? 1 : 0, transition: 'opacity 1s ease-in-out' }}>
        <Canvas camera={{ position: [0, 0, 5], fov: 75 }} style={{ pointerEvents: 'none' }}>
          <Story3DEffects genre={selectedBook?.genre} />
        </Canvas>
      </div>

      <header className="fixed top-0 left-0 w-full p-8 z-40 pointer-events-none flex justify-between items-center text-[#f4ecd8] opacity-60">
        <h1 className="text-xl font-serif tracking-widest uppercase"><Feather size={18} className="inline mr-2"/>Storybook</h1>
      </header>

      {/* MAIN CONTENT AREA */}
      <AnimatePresence mode="wait">
        {!selectedBook ? (
          
          /* === LIBRARY VIEW === */
          <motion.div 
            key="library"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={springTransition}
            className="relative z-10 w-full h-full overflow-y-auto px-8 py-20"
          >
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <h1 className="text-5xl md:text-6xl font-serif text-[#f4ecd8] font-bold mb-4 drop-shadow-xl">The Great Library</h1>
                <p className="text-xl text-[#f4ecd8]/60 font-serif italic">Select a tome to begin your journey</p>
              </div>

              {/* Grid of Books using layoutId for morphing */}
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-x-8 gap-y-16">
                {stories.map((story) => (
                  <motion.div 
                    layoutId={`book-container-${story.id}`}
                    key={story.id}
                    onClick={() => {
                      setSelectedBook(story);
                      // Delay the 3D particles slightly so the book opens first
                      setTimeout(() => setBookOpened(true), 500);
                    }}
                    className="cursor-pointer group flex flex-col items-center"
                  >
                    <motion.div 
                      whileHover={{ y: -15, scale: 1.05, rotateY: 5 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className="relative w-full `aspect-[2/3]` rounded shadow-[0_20px_40px_rgba(0,0,0,0.8)] overflow-hidden border-2 border-[#3a1a0c] mb-6 preserve-3d"
                    >
                      <img src={story.image} alt={story.title} className="absolute inset-0 w-full h-full object-cover filter brightness-[0.85] group-hover:brightness-110 transition-all duration-500" />
                      <div className="absolute top-0 left-0 w-4 h-full bg-black/40 border-r border-white/10"></div>
                      <div className="absolute inset-x-0 bottom-0 p-4 `bg-gradient-to-t` from-black/90 to-transparent text-center">
                        <span className="text-[10px] uppercase tracking-[0.2em] font-sans font-bold block mb-1 drop-shadow-md" style={{ color: story.color }}>
                          {story.genre}
                        </span>
                      </div>
                    </motion.div>
                    <h3 className="text-[#f4ecd8] font-serif font-bold text-center leading-tight opacity-90 px-2 group-hover:opacity-100 transition-opacity">
                      {story.title}
                    </h3>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

        ) : (

          /* === SINGLE BOOK VIEW === */
          <motion.div 
            key="book-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={springTransition}
            className="relative z-20 w-full h-full flex flex-col items-center justify-center p-4 md:p-12"
          >
            {/* Smooth Back Button */}
            <motion.button 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 0.7, x: 0 }}
              whileHover={{ opacity: 1, x: -5 }}
              onClick={() => {
                setBookOpened(false);
                setSelectedBook(null);
              }}
              className="absolute top-8 left-8 flex items-center gap-2 text-[#f4ecd8] z-50 font-serif italic text-lg"
            >
              <ArrowLeft size={24} /> Close Book
            </motion.button>

            <motion.div 
              layoutId={`book-container-${selectedBook.id}`}
              transition={springTransition}
              className="relative w-full `max-w-[1000px]` `aspect-[1000/650]` drop-shadow-[0_30px_60px_rgba(0,0,0,0.9)] flex items-center justify-center"
            >
              {/* Instruction fades out as you interact */}
              <motion.div 
                animate={{ opacity: [0.2, 0.6, 0.2] }}
                transition={{ repeat: Infinity, duration: 3 }}
                className="absolute -bottom-12 w-full text-center text-[#f4ecd8]/40 text-xs tracking-[0.3em] uppercase font-sans pointer-events-none"
              >
                Scroll Wheel or Drag to Turn Pages
              </motion.div>

              <HTMLFlipBook 
                width={500} 
                height={650} 
                size="stretch"
                minWidth={315}
                maxWidth={600}
                minHeight={400}
                maxHeight={800}
                drawShadow={true}
                flippingTime={1000}
                usePortrait={false}
                maxShadowOpacity={0.7}
                showCover={true}
                mobileScrollSupport={true}
                className="book-wrapper"
                ref={bookRef}
              >
                {/* Front Cover */}
                <Page number={0} isHard={true}>
                  <div className="h-full border-4 border-[#3a1a0c] p-0 relative bg-[#4a2211]">
                    <img src={selectedBook.image} alt="Cover" className="absolute inset-0 w-full h-full object-cover opacity-80" />
                    <div className="absolute inset-0 bg-black/40"></div>
                    <div className="absolute inset-0 p-8 flex flex-col items-center justify-center text-center">
                      <SparkleIcon size={32} color={selectedBook.color} className="mb-4 drop-shadow-lg" />
                      <h1 className="text-4xl md:text-5xl font-serif font-bold tracking-tight mb-4 text-[#f4ecd8] drop-shadow-2xl">
                        {selectedBook.title}
                      </h1>
                      <div className="w-16 h-1 bg-white/50 my-4 mx-auto rounded-full"></div>
                      <p className="text-sm tracking-[0.2em] uppercase font-sans font-bold drop-shadow-lg" style={{ color: selectedBook.color }}>
                        {selectedBook.genre}
                      </p>
                    </div>
                  </div>
                </Page>

                <Page number={1} isHard={true}>
                  <div className="h-full w-full flex items-center justify-center opacity-10">
                    <span className="font-serif text-2xl italic">Ex Libris</span>
                  </div>
                </Page>

                {/* Left Art Page */}
                <Page number={2}>
                  <div className="flex flex-col items-center justify-center h-full relative p-0 overflow-hidden shadow-inner border border-[#3a1a0c]/10 rounded-sm">
                    <img 
                      src={selectedBook.image} 
                      alt={selectedBook.title} 
                      className="absolute inset-0 w-full h-full object-cover filter contrast-125 sepia-[0.2]"
                    />
                    <div className="absolute top-6 left-6 bg-[#fdfbf7]/95 backdrop-blur-md px-6 py-3 border border-[#3a1a0c]/20 shadow-xl flex items-center gap-3">
                      <SparkleIcon size={18} color={selectedBook.color || '#3a1a0c'} />
                      <span className="text-xs uppercase tracking-[0.25em] font-sans font-bold text-[#3a1a0c]">
                        {selectedBook.genre}
                      </span>
                    </div>
                  </div>
                </Page>

                {/* Right Text Page (Story Part 1) */}
                <Page number={3}>
                  <div className="flex flex-col h-full pt-4 relative z-50">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold leading-tight mb-6 text-[#1a120b]">
                      {selectedBook.title}
                    </h2>
                    <div className="w-16 `h-[2px]` bg-[#3a1a0c] opacity-20 mb-8"></div>
                    <p className="text-base md:text-lg leading-[1.8] font-serif text-justify first-letter:text-6xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-2 opacity-90 text-[#2c2a25] `flex-grow`">
                      {selectedBook.pages ? selectedBook.pages[0] : selectedBook.text}
                    </p>
                  </div>
                </Page>

                {/* Left Text Page (Story Part 2) */}
                <Page number={4}>
                  <div className="flex flex-col h-full pt-10 relative z-50">
                    <p className="text-base md:text-lg leading-[1.8] font-serif text-justify opacity-90 text-[#2c2a25] `flex-grow`">
                      {selectedBook.pages ? selectedBook.pages[1] : ""}
                    </p>
                  </div>
                </Page>

                {/* Right Text Page (Story Part 3) */}
                <Page number={5}>
                  <div className="flex flex-col h-full pt-10 relative z-50">
                    <p className="text-base md:text-lg leading-[1.8] font-serif text-justify opacity-90 text-[#2c2a25] `flex-grow`">
                      {selectedBook.pages ? selectedBook.pages[2] : ""}
                    </p>
                    <div className="mt-auto pt-8 flex justify-center pb-4">
                      <button 
                        onPointerDown={(e) => e.stopPropagation()}
                        onMouseDown={(e) => e.stopPropagation()}
                        onClick={(e) => {
                          e.stopPropagation();
                          alert(`You finished reading ${selectedBook.title}!`);
                        }}
                        className="px-8 py-3 border border-[#2c2a25]/30 hover:bg-[#2c2a25]/5 transition-colors font-serif italic text-sm rounded cursor-pointer pointer-events-auto"
                      >
                        Finish Story
                      </button>
                    </div>
                  </div>
                </Page>

                {/* End Pages */}
                <Page number={6}>
                  <div className="h-full flex flex-col items-center justify-center">
                    <div className="w-16 h-px bg-[#3a1a0c] opacity-20 mb-8"></div>
                    <span className="font-serif text-2xl italic opacity-50">The End</span>
                    <div className="w-16 h-px bg-[#3a1a0c] opacity-20 mt-8"></div>
                  </div>
                </Page>

                <Page number={7}>
                  <div className="h-full w-full flex items-center justify-center opacity-10">
                     <Feather size={48} />
                  </div>
                </Page>

                <Page number={8} isHard={true}>
                   <div className="h-full w-full bg-[#4a2211]/20"></div>
                </Page>

                <Page number={9} isHard={true}>
                   <div className="h-full w-full bg-[#4a2211] flex items-center justify-center border-4 border-[#3a1a0c] shadow-inner">
                    <span className="text-xs tracking-[0.3em] uppercase text-[#f4ecd8]/40 font-sans">
                      The Great Library
                    </span>
                  </div>
                </Page>
              </HTMLFlipBook>
            </motion.div>
          </motion.div>

        )}
      </AnimatePresence>
    </div>
  );
}
