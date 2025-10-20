import React, { useState, useRef, useEffect } from 'react';
import Particles from '../components/Particles';
const Login = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [errors, setErrors] = useState({});
  const [isResendDisabled, setIsResendDisabled] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
  
  const otpRefs = useRef([]);

  const validatePhoneNumber = (phone) => {
    const phoneRegex = /^\d{10}$/; // Exactly 10 digits
    return phoneRegex.test(phone);
  };

  const handleSendCode = async () => {
    const newErrors = {};
    
    if (!phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
    } else if (!validatePhoneNumber(phoneNumber)) {
      newErrors.phoneNumber = 'Please enter exactly 10 digit phone number';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setIsSendingOtp(true);
    
    // Simulate API call to send OTP
    try {
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate 2 second API call
      
      setIsOtpSent(true);
      startResendTimer();
    } catch (error) {
      setErrors({ phoneNumber: 'Failed to send OTP. Please try again.' });
    } finally {
      setIsSendingOtp(false);
    }
  };

  // Only allow numbers and limit to 10 digits in phone input
  const handlePhoneNumberChange = (e) => {
    const value = e.target.value.replace(/\D/g, ''); // Remove non-digit characters
    if (value.length <= 10) { // Limit to 10 characters
      setPhoneNumber(value);
    }
  };

  const handleOtpChange = (index, value) => {
    // Only allow numbers
    if (value === '' || /^\d$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      // Auto-focus next input
      if (value !== '' && index < 5) {
        otpRefs.current[index + 1]?.focus();
      }
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && otp[index] === '' && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  // Prevent paste with non-numeric characters and limit to 10 digits
  const handlePaste = (e) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData('text').replace(/\D/g, '');
    if (pasteData.length === 6) {
      const newOtp = pasteData.split('').slice(0, 6);
      setOtp(newOtp);
      // Focus the last input
      otpRefs.current[5]?.focus();
    }
  };

  const handleVerifyOtp = async () => {
    const otpString = otp.join('');
    const newErrors = {};
    
    if (!otpString.trim()) {
      newErrors.otp = 'OTP is required';
    } else if (otpString.length !== 6) {
      newErrors.otp = 'Please enter all 6 digits';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setIsVerifyingOtp(true);
    
    // Simulate API call to verify OTP
    try {
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate 2 second API call
      
      // Handle successful OTP verification
      console.log('OTP verified successfully:', otpString);
      // You can redirect or show success message here
    } catch (error) {
      setErrors({ otp: 'Invalid OTP. Please try again.' });
    } finally {
      setIsVerifyingOtp(false);
    }
  };

  const startResendTimer = () => {
    setIsResendDisabled(true);
    let timer = 30;
    setResendTimer(timer);

    const countdown = setInterval(() => {
      timer -= 1;
      setResendTimer(timer);

      if (timer <= 0) {
        clearInterval(countdown);
        setIsResendDisabled(false);
      }
    }, 1000);
  };

  const handleResendCode = async () => {
    if (!isResendDisabled) {
      setIsSendingOtp(true);
      
      try {
        await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate 2 second API call
        
        startResendTimer();
        // Resend OTP logic here
        console.log('Resending OTP...');
      } catch (error) {
        setErrors({ otp: 'Failed to resend OTP. Please try again.' });
      } finally {
        setIsSendingOtp(false);
      }
    }
  };

  const handleBackToPhone = () => {
    setIsOtpSent(false);
    setOtp(['', '', '', '', '', '']);
    setErrors({});
  };

  // Focus first OTP input when OTP screen appears
  useEffect(() => {
    if (isOtpSent) {
      otpRefs.current[0]?.focus();
    }
  }, [isOtpSent]);

  return (
    <div className="w-full h-screen relative bg-black flex justify-center items-center overflow-hidden">
  
  {/* Galaxy Background - Full Screen */}
  <div className="absolute inset-0 z-0">
     <Particles
    particleColors={['#ffffff', '#ffffff']}
    particleCount={1300}
    particleSpread={10}
    speed={0.1}
    particleBaseSize={100}
   // moveParticlesOnHover={true}
    alphaParticles={false}
    disableRotation={false}
  />
  </div>

  {/* Login Form Container */}
  <div className="relative z-10 w-full max-w-6xl mx-4">
    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
      <div className="flex flex-col md:flex-row">
        
        {/* Left Side - OTP Section */}
        <div className="md:w-1/2 p-8 md:p-12 bg-white/95 backdrop-blur-sm">
          <div className="max-w-md mx-auto">
            <h1 className="text-3xl font-bold text-gray-800 text-center mb-8">
              {isOtpSent ? 'Enter OTP' : 'Admin Login'}
            </h1>

            {!isOtpSent ? (
              /* Phone Number Form */
              <div className="space-y-6">
                <div>
                  <label className="block text-lg font-medium text-gray-700 mb-3">
                    Phone Number
                  </label>
                  <div className="relative">
                    <input
                      type="tel"
                      value={phoneNumber}
                      onChange={handlePhoneNumberChange}
                      placeholder="Enter 10 Digit Phone Number"
                      className={`w-full px-4 py-4 text-lg border-2 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                        errors.phoneNumber ? 'border-red-500' : 'border-gray-300'
                      }`}
                      inputMode="numeric"
                      maxLength={10}
                      disabled={isSendingOtp}
                    />
                    {errors.phoneNumber && (
                      <p className="text-red-500 text-sm mt-2">{errors.phoneNumber}</p>
                    )}
                    <div className="text-right text-sm text-gray-500 mt-1">
                      {phoneNumber.length}/10
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleSendCode}
                  disabled={phoneNumber.length !== 10 || isSendingOtp}
                  className={`w-full font-semibold py-4 px-4 rounded-xl text-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                    phoneNumber.length === 10 && !isSendingOtp
                      ? 'bg-blue-600 hover:bg-blue-700 text-white transform hover:scale-105' 
                      : 'bg-gray-400 text-gray-200 cursor-not-allowed'
                  } ${isSendingOtp ? 'opacity-75' : ''}`}
                >
                  {isSendingOtp ? (
                    <div className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending OTP...
                    </div>
                  ) : (
                    'Send Code'
                  )}
                </button>
              </div>
            ) : (
              /* OTP Form */
              <div className="space-y-6">
                <div className="text-center">
                  <p className="text-gray-600 mb-2 text-lg">
                    We sent a verification code to
                  </p>
                  <div className="flex items-center justify-center space-x-2">
                    <span className="font-semibold text-gray-800 text-lg">
                      {phoneNumber}
                    </span>
                    <button
                      onClick={handleBackToPhone}
                      className="text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors duration-200"
                      disabled={isVerifyingOtp}
                    >
                      Edit
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-lg font-medium text-gray-700 mb-4 text-center">
                    Enter Verification Code
                  </label>
                  <div 
                    className="flex justify-center space-x-3 mb-4"
                    onPaste={handlePaste}
                  >
                    {otp.map((digit, index) => (
                      <input
                        key={index}
                        ref={(ref) => (otpRefs.current[index] = ref)}
                        type="text"
                        value={digit}
                        onChange={(e) => handleOtpChange(index, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(index, e)}
                        maxLength={1}
                        className={`w-10 h-10 sm:w-11 sm:h-11 md:w-14 md:h-14 text-2xl text-center border-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 ${
                          errors.otp ? 'border-red-500' : 'border-gray-300'
                        } ${isVerifyingOtp ? 'opacity-50' : ''}`}
                        inputMode="numeric"
                        pattern="[0-9]*"
                        disabled={isVerifyingOtp}
                      />
                    ))}
                  </div>
                  {errors.otp && (
                    <p className="text-red-500 text-sm text-center mt-2">{errors.otp}</p>
                  )}
                </div>

                <button
                  onClick={handleVerifyOtp}
                  disabled={isVerifyingOtp || otp.join('').length !== 6}
                  className={`w-full font-semibold py-4 px-4 rounded-xl text-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                    otp.join('').length === 6 && !isVerifyingOtp
                      ? 'bg-blue-600 hover:bg-blue-700 text-white transform hover:scale-105'
                      : 'bg-gray-400 text-gray-200 cursor-not-allowed'
                  } ${isVerifyingOtp ? 'opacity-75' : ''}`}
                >
                  {isVerifyingOtp ? (
                    <div className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Verifying...
                    </div>
                  ) : (
                    'Verify Code'
                  )}
                </button>

                <div className="text-center">
                  <button
                    onClick={handleResendCode}
                    disabled={isResendDisabled || isSendingOtp}
                    className={`text-lg font-medium transition-colors duration-200 ${
                      isResendDisabled || isSendingOtp
                        ? 'text-gray-400 cursor-not-allowed'
                        : 'text-blue-600 hover:text-blue-800'
                    }`}
                  >
                    {isSendingOtp ? (
                      <div className="flex items-center justify-center">
                        <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Sending...
                      </div>
                    ) : isResendDisabled ? (
                      `Resend code in ${resendTimer}s`
                    ) : (
                      'Resend code'
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
          
        {/* Right Side - Image Section */}
        <div className="md:w-1/2 bg-gradient-to-br from-blue-400 to-blue-100  p-8 flex items-center justify-center relative">
          {/* Optional: Add a subtle overlay to improve text readability */}
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="text-center text-white relative z-10">
            <div className="w-64 h-64 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
              <svg 
                className="w-32 h-32 text-blue-600" 
                fill="currentColor" 
                viewBox="0 0 20 20"
              >
                <path 
                  fillRule="evenodd" 
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" 
                  clipRule="evenodd" 
                />
              </svg>
            </div>
            <h2 className="text-3xl font-bold mb-4">Secure Login</h2>
            <p className="text-blue-100 text-lg">Enter your phone number to receive a one-time password</p>
          </div>
        </div>

      </div>
    </div>
  </div>
    </div>
  );
};

export default Login;