import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const AnimatedInput = ({ 
  label, 
  type = 'text', 
  name, 
  value, 
  onChange, 
  placeholder, 
  required = false, 
  icon: Icon,
  rows,
  min,
  max,
  step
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

  const isTextarea = type === 'textarea';
  const isDate = type === 'date';
  const isNumber = type === 'number';

  const inputClasses = `
    w-full px-4 py-4 text-base border-2 rounded-xl transition-all duration-300 ease-out
    bg-white backdrop-blur-sm font-medium
    ${isFocused 
      ? 'border-blue-500 shadow-lg shadow-blue-500/10 bg-white ring-4 ring-blue-500/10' 
      : 'border-gray-300 hover:border-gray-400 hover:shadow-md'
    }
    focus:outline-none placeholder:text-gray-400
  `;

  const labelClasses = `
    block text-sm font-semibold text-gray-700 mb-2
    ${isFocused ? 'text-blue-600' : ''}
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
          {Icon && (
            <Icon className={`inline h-4 w-4 mr-2 transition-colors duration-300 ${
              isFocused ? 'text-blue-600' : 'text-gray-500'
            }`} />
          )}
          {label} {required && <span className="text-red-500 ml-1">*</span>}
        </label>
        
        <div className="relative">
          {isTextarea ? (
            <textarea
              name={name}
              value={value}
              onChange={handleChange}
              onFocus={handleFocus}
              onBlur={handleBlur}
              rows={rows || 4}
              className={`${inputClasses} resize-none`}
              placeholder={placeholder}
              required={required}
            />
          ) : (
            <input
              type={type}
              name={name}
              value={value}
              onChange={handleChange}
              onFocus={handleFocus}
              onBlur={handleBlur}
              className={inputClasses}
              placeholder={placeholder}
              required={required}
              min={min}
              max={max}
              step={step}
            />
          )}
          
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

export default AnimatedInput;
