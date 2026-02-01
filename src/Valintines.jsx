import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useAnimation } from 'framer-motion';

export default function ValentineGame() {
  const [gameStarted, setGameStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [noCount, setNoCount] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [particles, setParticles] = useState([]);
  const controls = useAnimation();

  const questions = [
    {
      question: "Do you believe in love at first sight? 👀",
      options: ["Yes, absolutely! ✨", "Maybe... 💕", "Not sure yet 🤔"]
    },
    {
      question: "What makes your heart skip a beat? 💓",
      options: ["Sweet surprises 🎁", "Thoughtful gestures 💌", "Quality time together ⏰"]
    },
    {
      question: "What's your idea of a perfect date? 🌹",
      options: ["Cozy night in 🏠", "Adventure outside 🌄", "Romantic dinner 🍽️"]
    },
    {
      question: "How do you feel about grand romantic gestures? 💐",
      options: ["Love them! 😍", "Small things matter more 🥰", "Both are great! 💕"]
    },
    {
      question: "If love had a color, what would it be? 🎨",
      options: ["Red like passion ❤️", "Pink like sweetness 💗", "Rainbow like joy 🌈"]
    },
    {
      question: "Will you be my Valentine? 💝",
      isMainQuestion: true
    }
  ];

  const createParticle = (x, y) => {
    const id = Date.now() + Math.random();
    const particle = {
      id,
      x,
      y,
      emoji: ['❤️', '💕', '💖', '💗', '💝', '🌹', '✨'][Math.floor(Math.random() * 7)]
    };
    
    setParticles(prev => [...prev, particle]);
    setTimeout(() => {
      setParticles(prev => prev.filter(p => p.id !== id));
    }, 2000);
  };

  const handleAnswer = (answer) => {
    setAnswers([...answers, answer]);
    if (currentQuestion < questions.length - 1) {
      setTimeout(() => {
        setCurrentQuestion(currentQuestion + 1);
      }, 300);
    }
  };

  const handleYes = () => {
    setShowSuccess(true);
    // Create confetti effect
    for (let i = 0; i < 50; i++) {
      setTimeout(() => {
        createParticle(
          Math.random() * window.innerWidth,
          Math.random() * window.innerHeight
        );
      }, i * 50);
    }
  };

  const handleNo = () => {
    setNoCount(noCount + 1);
    controls.start({
      rotate: [0, -10, 10, -10, 0],
      transition: { duration: 0.5 }
    });
  };

  const getNoButtonText = () => {
    const texts = [
      "No",
      "Are you sure? 🥺",
      "Really? 😢",
      "Think again! 💭",
      "Pretty please? 🙏",
      "Please reconsider! 💔",
      "Don't break my heart! 😭",
      "One more chance? 🌹",
      "I'm begging you! 😫",
      "You're killing me! 💀"
    ];
    return texts[Math.min(noCount, texts.length - 1)];
  };

  const getNoButtonStyle = () => {
    if (noCount > 2) {
      const positions = [
        { left: '15%', top: '25%' },
        { right: '15%', top: '35%' },
        { left: '20%', bottom: '30%' },
        { right: '20%', bottom: '25%' },
        { left: '50%', top: '20%' },
      ];
      return {
        position: 'absolute',
        ...positions[noCount % positions.length],
        transform: 'translate(-50%, -50%)',
      };
    }
    return {};
  };

  const getYesButtonSize = () => {
    const sizes = [
      'text-xl px-10 py-4',
      'text-2xl px-12 py-5',
      'text-3xl px-16 py-6',
      'text-4xl px-20 py-8',
      'text-5xl px-24 py-10',
      'text-6xl px-28 py-12'
    ];
    return sizes[Math.min(Math.floor(noCount / 2), sizes.length - 1)];
  };

  const getNoButtonSize = () => {
    if (noCount > 4) return 'text-sm px-4 py-2';
    if (noCount > 6) return 'text-xs px-3 py-1';
    return 'text-base px-6 py-3';
  };

  // Start screen
  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-linear-to-br from-pink-400 via-red-400 to-purple-500 flex items-center justify-center p-4 relative overflow-hidden">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", duration: 1 }}
          className="text-center relative z-10"
        >
          <motion.div
            animate={{ 
              scale: [1, 1.05, 1],
              rotate: [0, 3, -3, 0]
            }}
            transition={{ 
              repeat: Infinity, 
              duration: 3,
              ease: "easeInOut"
            }}
          >
            <h1 className="text-7xl font-bold text-white mb-4 drop-shadow-2xl">
              💝 A Special Message 💝
            </h1>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-2xl text-white mb-8 drop-shadow-lg"
          >
            I have something important to ask you...
          </motion.p>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setGameStarted(true)}
            className="bg-white text-pink-600 text-2xl font-bold px-12 py-5 rounded-full shadow-2xl hover:shadow-pink-300 transition-all duration-300"
          >
            Click to Begin ✨
          </motion.button>

          {/* Floating hearts background */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(25)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-3xl"
                style={{
                  left: `${Math.random() * 100}%`,
                }}
                initial={{ y: -50 }}
                animate={{
                  y: '100vh',
                  rotate: 360,
                  opacity: [0, 0.6, 0]
                }}
                transition={{
                  duration: Math.random() * 3 + 3,
                  repeat: Infinity,
                  delay: Math.random() * 3,
                  ease: "linear"
                }}
              >
                {['❤️', '💕', '💖', '💗', '🌹'][i % 5]}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    );
  }

  // Success screen
  if (showSuccess) {
    return (
      <div className="min-h-screen bg-linear-to-br from-pink-400 via-red-400 to-purple-500 flex items-center justify-center p-4 relative overflow-hidden">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", duration: 1 }}
          className="text-center relative z-10 max-w-2xl"
        >
          <motion.h1
            className="text-7xl font-bold text-white mb-8 drop-shadow-2xl"
            animate={{ 
              scale: [1, 1.1, 1],
            }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            YES! 🎉💕
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-3xl p-2 shadow-2xl mb-6"
          >
            <img 
              src="https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExczA3bnNrM21ueGVxa2QybDJ5MnBja29sb2o4bHBiNGZtaXB6dHZ5aCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/xsPoCem6CmfnFFyQkr/giphy.gif" 
              alt="Celebration"
              className="rounded-2xl w-full h-72"
            />
          </motion.div>

          <motion.p
            className="text-4xl text-white font-bold mb-6 drop-shadow-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            You've Made Me The Happiest! 💖
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-xl text-white mb-8"
          >
            <p>This Valentine's Day is going to be amazing! 🌹</p>
          </motion.div>

          <motion.div className="flex flex-wrap justify-center gap-3 mb-8">
            {answers.map((answer, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + index * 0.1 }}
                className="bg-white bg-opacity-20 backdrop-blur-sm px-4 py-2 rounded-full text-zinc-500 text-sm"
              >
                ✨ {answer}
              </motion.div>
            ))}
          </motion.div>

          {/* Confetti */}
          {particles.map(particle => (
            <motion.div
              key={particle.id}
              className="absolute text-2xl pointer-events-none"
              initial={{ x: particle.x, y: particle.y, opacity: 1, scale: 0 }}
              animate={{ 
                y: particle.y - 100, 
                opacity: 0, 
                scale: 1.5,
                rotate: 360
              }}
              transition={{ duration: 2 }}
              style={{ left: 0, top: 0 }}
            >
              {particle.emoji}
            </motion.div>
          ))}

          {/* Floating hearts */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(80)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-2xl"
                style={{
                  left: `${Math.random() * 100}%`,
                }}
                initial={{ y: -50 }}
                animate={{
                  y: '100vh',
                  rotate: 360,
                }}
                transition={{
                  duration: Math.random() * 2 + 2,
                  repeat: Infinity,
                  delay: i * 0.05,
                  ease: "linear"
                }}
              >
                {['❤️', '💕', '💖', '💗', '💝', '🌹', '✨', '🎉'][i % 8]}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    );
  }

  // Main game screen
  const currentQ = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-linear-to-br from-pink-300 via-purple-300 to-red-300 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Mouse trail particles */}
      {particles.map(particle => (
        <motion.div
          key={particle.id}
          className="absolute text-xl pointer-events-none z-50"
          initial={{ x: particle.x, y: particle.y, opacity: 1, scale: 0 }}
          animate={{ 
            y: particle.y - 80, 
            opacity: 0, 
            scale: 1.5,
            rotate: 360
          }}
          transition={{ duration: 1.5 }}
          style={{ left: 0, top: 0 }}
        >
          {particle.emoji}
        </motion.div>
      ))}

      {/* Background floating hearts */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-3xl"
            style={{
              left: `${Math.random() * 100}%`,
            }}
            initial={{ y: -50 }}
            animate={{
              y: '100vh',
              rotate: 360,
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "linear"
            }}
          >
            {['❤️', '💕', '💖', '🌹'][i % 4]}
          </motion.div>
        ))}
      </div>

      {/* Main content */}
      <div className="max-w-2xl w-full relative z-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6"
        >
          <motion.h1 
            className="text-5xl font-bold text-white mb-4 drop-shadow-xl"
            animate={{ 
              scale: [1, 1.02, 1],
            }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            💝 Valentine's Journey 💝
          </motion.h1>
          
          {/* Progress bar */}
          <div className="bg-white bg-opacity-30 rounded-full h-3 overflow-hidden backdrop-blur-sm mb-2">
            <motion.div
              className="h-full bg-linear-to-r from-pink-500 to-red-500 shadow-lg"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          <p className="text-white text-base font-semibold">
            Question {currentQuestion + 1} of {questions.length}
          </p>
        </motion.div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, scale: 0.9, rotateY: 90 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            exit={{ opacity: 0, scale: 0.9, rotateY: -90 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <motion.div
              animate={controls}
              className="bg-white rounded-3xl shadow-2xl p-8 relative overflow-hidden"
            >
              {/* Top linear border */}
              <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-pink-500 via-red-500 to-purple-500"></div>
              
              {/* Corner hearts */}
              <motion.div
                className="absolute top-3 right-3 text-3xl"
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              >
                💖
              </motion.div>
              <motion.div
                className="absolute bottom-3 left-3 text-3xl"
                animate={{ rotate: -360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              >
                💕
              </motion.div>

              <motion.h2
                className="text-3xl font-bold bg-linear-to-r from-pink-600 to-red-600 bg-clip-text text-transparent mb-8 text-center px-8"
                animate={{ scale: [1, 1.01, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                {currentQ.question}
              </motion.h2>

              {currentQ.isMainQuestion ? (
                <div className="relative min-h-70 flex flex-col items-center justify-center gap-6 py-4">
                  <motion.button
                    whileHover={{ scale: 1.08, rotate: [0, -2, 2, 0] }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleYes}
                    className={`${getYesButtonSize()} bg-linear-to-r from-pink-500 via-red-500 to-purple-500 text-white font-bold rounded-full shadow-2xl hover:shadow-pink-400 transition-all duration-300 z-10`}
                  >
                    Yes! 💕
                  </motion.button>

                  <motion.button
                    key={noCount}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleNo}
                    style={getNoButtonStyle()}
                    className={`${getNoButtonSize()} bg-gray-300 text-gray-700 font-bold rounded-full shadow-lg transition-all duration-300`}
                  >
                    {getNoButtonText()}
                  </motion.button>

                  {noCount > 3 && (
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-center text-pink-600 font-semibold text-sm absolute bottom-4"
                    >
                      The "Yes" button is looking pretty good, isn't it? 😊
                    </motion.p>
                  )}
                </div>
              ) : (
                <div className="space-y-3">
                  {currentQ.options.map((option, index) => (
                    <motion.button
                      key={index}
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ 
                        scale: 1.02, 
                        x: 8,
                      }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleAnswer(option)}
                      className="w-full text-left px-6 py-4 bg-linear-to-r from-pink-50 to-purple-50 rounded-xl hover:from-pink-100 hover:to-purple-100 transition-all duration-300 text-lg font-semibold text-gray-800 shadow-md border-2 border-pink-100 hover:border-pink-300"
                    >
                      {option}
                    </motion.button>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Progress dots */}
        <motion.div
          className="mt-6 flex justify-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {questions.map((_, index) => (
            <motion.div
              key={index}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentQuestion
                  ? 'bg-white w-10'
                  : index < currentQuestion
                  ? 'bg-pink-200 w-2'
                  : 'bg-white bg-opacity-30 w-2'
              }`}
              whileHover={{ scale: 1.3 }}
            />
          ))}
        </motion.div>

        {/* Bottom hint */}
        {currentQuestion < questions.length - 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-4 text-center"
          >
            <span className="text-zinc-500 text-sm bg-white bg-opacity-20 backdrop-blur-sm rounded-full px-5 py-2 inline-block">
              💡 Each answer brings us closer! ✨
            </span>
          </motion.div>
        )}
      </div>
        <h2 className='text-xs absolute bottom-0 left-0'>Made By : Ritesh with ❤️</h2>
    </div>
  );
}