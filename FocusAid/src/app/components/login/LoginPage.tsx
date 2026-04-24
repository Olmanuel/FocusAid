import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Eye, EyeOff, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import { FocusLogo } from '../FocusLogo';
import imgRectangle from 'figma:asset/4f2dd2de4e267b10d29393c13244a18f3e542b3b.png';
import imgMiva from 'figma:asset/d3679511b6b9a89d8a576fd6e8b6ab98a70f5b3e.png';

type Step = 'email' | 'password';

const EASE = [0.16, 1, 0.3, 1] as const;

export function LoginPage() {
  const { login } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>('email');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [keepLoggedIn, setKeepLoggedIn] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const getFirstName = (email: string) => {
    const namePart = email.split('@')[0].split('.')[0];
    return namePart.charAt(0).toUpperCase() + namePart.slice(1);
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) { setEmailError('Please enter your student email address.'); return; }
    if (!email.includes('@')) { setEmailError('Please enter a valid email address.'); return; }
    setEmailError('');
    setStep('password');
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) { setPasswordError('Please enter your password.'); return; }
    setPasswordError('');
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 900));
    login(email, password);
    navigate('/dashboard/overview');
  };

  return (
    <div className="relative min-h-screen w-full bg-white overflow-hidden flex flex-col items-center justify-center">

      {/* Background blobs — animated float */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute left-[-300px] top-[-300px] w-[700px] h-[700px] blob-a">
          <svg className="w-full h-full" fill="none" viewBox="0 0 1676 1676">
            <g filter="url(#f1)">
              <circle cx="838" cy="838" fill="#FF9B86" r="438" />
            </g>
            <defs>
              <filter id="f1" filterUnits="userSpaceOnUse" x="0" y="0" width="1676" height="1676" colorInterpolationFilters="sRGB">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                <feGaussianBlur stdDeviation="200" result="effect1" />
              </filter>
            </defs>
          </svg>
        </div>
        <div className="absolute right-[-300px] bottom-[-200px] w-[700px] h-[700px] blob-b">
          <svg className="w-full h-full" fill="none" viewBox="0 0 1676 1676">
            <g filter="url(#f2)">
              <circle cx="838" cy="838" fill="#335CFF" r="438" />
            </g>
            <defs>
              <filter id="f2" filterUnits="userSpaceOnUse" x="0" y="0" width="1676" height="1676" colorInterpolationFilters="sRGB">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                <feGaussianBlur stdDeviation="200" result="effect2" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>

      {/* Background texture */}
      <div
        className="absolute inset-0 mix-blend-overlay opacity-20 pointer-events-none"
        style={{ backgroundImage: `url('${imgRectangle}')`, backgroundSize: 'cover' }}
      />

      {/* Logo + University — fade down */}
      <motion.div
        className="relative z-10 flex items-center gap-4 mb-8"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <FocusLogo size="lg" showText={true} />
        <AnimatePresence>
          {step === 'password' && (
            <motion.div
              className="flex items-center gap-4"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              <div className="w-px h-12 bg-[#2B303B]" />
              <img src={imgMiva} alt="MIVA Open University" className="h-10 object-contain" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Card — scale + fade up */}
      <motion.div
        className="relative z-10 bg-white rounded-[20px] border border-[#e1e4ea] px-7 py-8 w-full max-w-[456px] shadow-xl"
        initial={{ opacity: 0, y: 28, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
      >
        <AnimatePresence mode="wait">
          {step === 'email' ? (
            <motion.form
              key="email-step"
              onSubmit={handleEmailSubmit}
              className="flex flex-col gap-8"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.25, ease: EASE }}
            >
              <div className="text-center">
                <h1 className="text-[24px] text-[#101928] mb-2">Log In</h1>
                <p className="text-[#99a0ae] text-[16px]">Enter your student credentials to access your account</p>
              </div>

              <div className="flex flex-col gap-8">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[14px] font-medium text-[#101928]">Student Email Address</label>
                  <div className="relative">
                    <input
                      type="email"
                      value={email}
                      onChange={e => { setEmail(e.target.value); setEmailError(''); }}
                      placeholder="Enter Email"
                      className="w-full h-[56px] bg-white rounded-[10px] border border-[#d5e2ff] px-4 pr-12 text-[14px] text-[#0e121b] placeholder-[#99a0ae] focus:outline-none focus:border-[#335cff] focus:ring-2 focus:ring-[#335cff]/10 transition-all"
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[#667185]">
                      <Mail size={20} />
                    </div>
                  </div>
                  <AnimatePresence>
                    {emailError && (
                      <motion.p
                        className="text-red-500 text-[12px]"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2 }}
                      >
                        {emailError}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <motion.button
                  type="submit"
                  className="w-full h-[52px] bg-[#335cff] hover:bg-[#2648e8] text-white rounded-[10px] font-semibold text-[16px] transition-colors"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                >
                  Log into Student Account
                </motion.button>
              </div>

              <div className="flex items-center justify-center gap-2">
                <span className="text-[#98a2b3] text-[12px]">Are you new here?</span>
                <button type="button" onClick={() => navigate('/')} className="text-[#335cff] text-[14px] font-medium hover:underline">
                  Learn more about <span className="font-bold">Focus Aid</span>
                </button>
              </div>
            </motion.form>
          ) : (
            <motion.form
              key="password-step"
              onSubmit={handlePasswordSubmit}
              className="flex flex-col gap-8"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25, ease: EASE }}
            >
              <div className="text-center">
                <h1 className="text-[24px] text-[#101928] mb-2">Welcome {getFirstName(email)},</h1>
                <p className="text-[#99a0ae] text-[16px]">Enter your password to access your Focus Aid account</p>
              </div>

              <div className="flex flex-col gap-8">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[14px] font-medium text-[#101928]">Student Password</label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={e => { setPassword(e.target.value); setPasswordError(''); }}
                      placeholder="Enter password"
                      className="w-full h-[56px] bg-white rounded-[10px] border border-[#d5e2ff] px-4 pr-12 text-[14px] text-[#0e121b] placeholder-[#99a0ae] focus:outline-none focus:border-[#335cff] focus:ring-2 focus:ring-[#335cff]/10 transition-all"
                      autoFocus
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-[#667185] hover:text-[#335cff] transition-colors"
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                  <AnimatePresence>
                    {passwordError && (
                      <motion.p
                        className="text-red-500 text-[12px]"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2 }}
                      >
                        {passwordError}
                      </motion.p>
                    )}
                  </AnimatePresence>

                  <div className="flex items-center justify-between mt-1">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={keepLoggedIn}
                        onChange={e => setKeepLoggedIn(e.target.checked)}
                        className="w-4 h-4 rounded border-[#d5e2ff] text-[#335cff] cursor-pointer"
                      />
                      <span className="text-[14px] text-[#525866]">Keep me logged in</span>
                    </label>
                    <button type="button" className="text-[14px] text-[#335cff] hover:underline font-medium">
                      Forgot password?
                    </button>
                  </div>
                </div>

                <motion.button
                  type="submit"
                  disabled={isLoading}
                  className="w-full h-[52px] bg-[#335cff] hover:bg-[#2648e8] disabled:opacity-70 text-white rounded-[10px] font-semibold text-[16px] transition-colors flex items-center justify-center gap-2"
                  whileHover={{ scale: isLoading ? 1 : 1.01 }}
                  whileTap={{ scale: isLoading ? 1 : 0.98 }}
                  transition={{ duration: 0.15 }}
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Signing in...
                    </>
                  ) : (
                    'Log into Student Account'
                  )}
                </motion.button>
              </div>

              <div className="flex items-center justify-center gap-2">
                <span className="text-[#98a2b3] text-[12px]">Are you new here?</span>
                <button type="button" onClick={() => navigate('/')} className="text-[#335cff] text-[14px] font-medium hover:underline">
                  Learn more about <span className="font-bold">Focus Aid</span>
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Footer */}
      <motion.div
        className="absolute bottom-6 left-0 right-0 z-10 flex items-center justify-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <FocusLogo size="sm" showText={false} />
        <p className="text-[#3e3838] text-[14px]">
          Built by <span className="font-bold">Susan Pepple</span>.
        </p>
      </motion.div>
    </div>
  );
}