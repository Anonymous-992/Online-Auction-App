import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';

const AnimatedDatePicker = ({ 
  label, 
  name, 
  value, 
  onChange, 
  required = false, 
  min,
  max
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [hasValue, setHasValue] = useState(false);

  const handleFocus = () => setIsFocused(true);
  const handleBlur = (e) => {
    setIsFocused(false);
    setHasValue(e.target.value.length > 0);
  };

  const handleChange = (e) => {
    onChange(e);
    setHasValue(e.target.value.length > 0);
  };

  // Check if we have a value on component mount
  useEffect(() => {
    setHasValue(value && value.length > 0);
  }, [value]);

  // Format date for display
  const formatDateForDisplay = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const inputClasses = `
    w-full px-4 py-4 text-base border-2 rounded-xl transition-all duration-300 ease-out
    bg-white backdrop-blur-sm font-medium
    ${isFocused 
      ? 'border-blue-500 shadow-lg shadow-blue-500/10 bg-white ring-4 ring-blue-500/10' 
      : 'border-gray-300 hover:border-gray-400 hover:shadow-md'
    }
    focus:outline-none
    [&::-webkit-calendar-picker-indicator]:opacity-0
    [&::-webkit-calendar-picker-indicator]:absolute
    [&::-webkit-calendar-picker-indicator]:right-4
    [&::-webkit-calendar-picker-indicator]:w-5
    [&::-webkit-calendar-picker-indicator]:h-5
    [&::-webkit-calendar-picker-indicator]:cursor-pointer
  `;

  const labelClasses = `
    block text-sm font-semibold mb-2 transition-colors duration-300
    ${isFocused ? 'text-blue-600' : 'text-gray-700'}
  `;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative"
    >
      <div className="space-y-2">
        {/* Label outside input */}
        <label className={labelClasses}>
          <Calendar className={`inline h-4 w-4 mr-2 transition-colors duration-300 ${
            isFocused ? 'text-blue-600' : 'text-gray-500'
          }`} />
          {label} {required && <span className="text-red-500 ml-1">*</span>}
        </label>
        
        <div className="relative">
          {/* Date Input */}
          <input
            type="date"
            name={name}
            value={value}
            onChange={handleChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            className={inputClasses}
            required={required}
            min={min}
            max={max}
          />
          
          {/* Display formatted date */}
          {value && !isFocused && (
            <div className="absolute right-12 top-1/2 -translate-y-1/2 text-sm text-gray-600 pointer-events-none font-medium">
              {formatDateForDisplay(value)}
            </div>
          )}
          
          {/* Custom Calendar Icon (clickable) */}
          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="p-1 rounded-lg hover:bg-blue-50 transition-colors duration-200"
            >
              <Calendar className="h-4 w-4 text-blue-500" />
            </motion.div>
          </div>
          
          {/* Animated border */}
          <motion.div
            className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: isFocused ? '100%' : 0 }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default AnimatedDatePicker;
