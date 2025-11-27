import confetti from 'canvas-confetti';

// Confetti animation for auction creation
export const triggerAuctionCreatedConfetti = () => {
  const duration = 3000;
  const animationEnd = Date.now() + duration;
  const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

  function randomInRange(min, max) {
    return Math.random() * (max - min) + min;
  }

  const interval = setInterval(function() {
    const timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    const particleCount = 50 * (timeLeft / duration);

    // Create confetti from multiple points
    confetti({
      ...defaults,
      particleCount,
      origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
    });
    confetti({
      ...defaults,
      particleCount,
      origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
    });
  }, 250);
};

// Confetti animation for successful bid
export const triggerBidSuccessConfetti = () => {
  const count = 200;
  const defaults = {
    origin: { y: 0.7 }
  };

  function fire(particleRatio, opts) {
    confetti({
      ...defaults,
      ...opts,
      particleCount: Math.floor(count * particleRatio)
    });
  }

  fire(0.25, {
    spread: 26,
    startVelocity: 55,
  });

  fire(0.2, {
    spread: 60,
  });

  fire(0.35, {
    spread: 100,
    decay: 0.91,
    scalar: 0.8
  });

  fire(0.1, {
    spread: 120,
    startVelocity: 25,
    decay: 0.92,
    scalar: 1.2
  });

  fire(0.1, {
    spread: 120,
    startVelocity: 45,
  });
};

// Bidding hammer animation keyframes
export const hammerAnimation = {
  initial: { 
    rotate: -45, 
    scale: 1,
    y: 0 
  },
  animate: { 
    rotate: [0, -20, 0], 
    scale: [1, 1.2, 1],
    y: [0, -10, 0]
  },
  transition: { 
    duration: 0.6, 
    ease: "easeInOut",
    times: [0, 0.5, 1]
  }
};

// Success popup animation
export const successPopupAnimation = {
  initial: { 
    scale: 0, 
    opacity: 0,
    y: 50 
  },
  animate: { 
    scale: 1, 
    opacity: 1,
    y: 0 
  },
  exit: { 
    scale: 0, 
    opacity: 0,
    y: -50 
  },
  transition: { 
    type: "spring", 
    stiffness: 300, 
    damping: 20 
  }
};

// Card hover animations
export const cardHoverAnimation = {
  whileHover: { 
    scale: 1.02, 
    y: -5,
    transition: { duration: 0.2 }
  },
  whileTap: { 
    scale: 0.98 
  }
};

// Button press animations
export const buttonPressAnimation = {
  whileHover: { 
    scale: 1.05,
    transition: { duration: 0.2 }
  },
  whileTap: { 
    scale: 0.95 
  }
};

// Stagger animation for lists
export const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  show: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5 }
  }
};
