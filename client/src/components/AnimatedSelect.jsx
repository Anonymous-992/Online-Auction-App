import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Check } from 'lucide-react';

const AnimatedSelect = ({ 
  label, 
  name, 
  value, 
  onChange, 
  options = [], 
  required = false, 
  icon: Icon,
  placeholder = "Select an option"
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const selectedOption = options.find(option => option.value === value);

  const handleSelect = (optionValue) => {
    onChange({ target: { name, value: optionValue } });
    setIsOpen(false);
    setIsFocused(false);
  };

  const toggleOpen = () => {
    setIsOpen(!isOpen);
    setIsFocused(!isOpen);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative"
    >
      <div className="space-y-2">
        
        {/* Label outside select */}
        <label className={`
          block text-sm font-semibold mb-2 transition-colors duration-300
          ${isOpen || isFocused ? 'text-blue-600' : 'text-gray-700'}
        `}>
          {Icon && (
            <Icon className={`inline h-4 w-4 mr-2 transition-colors duration-300 ${
              isOpen || isFocused ? 'text-blue-600' : 'text-gray-500'
            }`} />
          )}
          {label} {required && <span className="text-red-500 ml-1">*</span>}
        </label>
        
        <div className="relative">
          {/* Select Button */}
          <button
            type="button"
            onClick={toggleOpen}
            className={`
              w-full px-4 py-4 text-base border-2 rounded-xl transition-all duration-300 ease-out
              bg-white backdrop-blur-sm text-left font-medium
              ${isOpen || isFocused
                ? 'border-blue-500 shadow-lg shadow-blue-500/10 bg-white ring-4 ring-blue-500/10' 
                : 'border-gray-300 hover:border-gray-400 hover:shadow-md'
              }
              focus:outline-none
            `}
          >
            <span className={`block ${selectedOption ? 'text-gray-900' : 'text-gray-400'}`}>
              {selectedOption ? selectedOption.label : placeholder}
            </span>
          </button>

          {/* Chevron Icon */}
          <div className="absolute right-4 top-1/2 -translate-y-1/2">
            <motion.div
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown className="h-5 w-5 text-gray-400" />
            </motion.div>
          </div>

          {/* Animated border */}
          <motion.div
            className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: isOpen ? '100%' : 0 }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Dropdown Options */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 z-50 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden"
          >
            <div className="max-h-60 overflow-y-auto">
              {options.map((option, index) => (
                <motion.button
                  key={option.value}
                  type="button"
                  onClick={() => handleSelect(option.value)}
                  className={`
                    w-full px-4 py-3 text-left hover:bg-blue-50 transition-colors duration-200
                    flex items-center justify-between
                    ${value === option.value ? 'bg-blue-50 text-blue-600' : 'text-gray-700'}
                  `}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, delay: index * 0.05 }}
                >
                  <span>{option.label}</span>
                  {value === option.value && (
                    <Check className="h-4 w-4 text-blue-600" />
                  )}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
    </motion.div>
  );
};

export default AnimatedSelect;
