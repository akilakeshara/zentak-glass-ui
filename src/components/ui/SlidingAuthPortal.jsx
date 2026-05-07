import React, { useState } from 'react';
import './style.css';
export default function SlidingAuthPortal({ className = '' }) {
  const [isRightPanelActive, setIsRightPanelActive] = useState(false);

  return (
    <div className={`sliding-auth-container ${isRightPanelActive ? 'right-panel-active' : ''} ${className}`}>
      
      {/* Decorative Animated Orbs */}
      <div className="absolute top-[-20%] left-[-10%] w-64 h-64 bg-purple-600 rounded-full mix-blend-multiply filter blur-[80px] opacity-40 animate-pulse" style={{ animationDuration: '4s' }}></div>
      <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-pink-500 rounded-full mix-blend-multiply filter blur-[80px] opacity-40 animate-pulse" style={{ animationDuration: '6s' }}></div>
      <div className="absolute bottom-[-20%] left-[20%] w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-[80px] opacity-40 animate-pulse" style={{ animationDuration: '5s' }}></div>

      {/* Sign Up Form */}
      <div className="sliding-form-container sliding-sign-up-container">
        <form onSubmit={(e) => e.preventDefault()} className="sliding-auth-form">
          <h2 className="text-3xl font-bold text-white mb-6 tracking-tight drop-shadow-sm">Create Account</h2>
          <div className="w-full mb-4 relative">
            <input type="text" placeholder="Name" className="sliding-input pl-10" />
            <svg className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
          </div>
          <div className="w-full mb-4 relative">
            <input type="email" placeholder="Email" className="sliding-input pl-10" />
            <svg className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
          </div>
          <div className="w-full mb-5 relative">
            <input type="password" placeholder="Password" className="sliding-input pl-10" />
            <svg className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
          </div>
          <button className="sliding-primary-btn mt-2">Sign Up</button>
        </form>
      </div>

      {/* Sign In Form */}
      <div className="sliding-form-container sliding-sign-in-container">
        <form onSubmit={(e) => e.preventDefault()} className="sliding-auth-form">
          <h2 className="text-3xl font-bold text-white mb-6 tracking-tight drop-shadow-sm">Welcome Back</h2>
          <div className="w-full mb-4 relative">
            <input type="email" placeholder="Email" className="sliding-input pl-10" />
            <svg className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
          </div>
          <div className="w-full mb-2 relative">
            <input type="password" placeholder="Password" className="sliding-input pl-10" />
            <svg className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
          </div>
          <a href="#" className="text-[#aaa] text-xs decoration-none my-3 hover:text-white transition-colors tracking-wide">Forgot your password?</a>
          <button className="sliding-primary-btn mt-2">Sign In</button>
        </form>
      </div>

      {/* Overlay */}
      <div className="sliding-overlay-container">
        <div className="sliding-overlay">
          
          <div className="sliding-overlay-panel sliding-overlay-left">
            <h2 className="text-4xl font-extrabold mb-2 tracking-tight text-white drop-shadow-lg">Hello, Developer!</h2>
            <p className="text-sm mt-4 leading-relaxed mb-8 text-white/90 max-w-[280px]">Already have an account? Log in to access your beautiful dashboard.</p>
            <button className="sliding-ghost-btn hover:scale-105 active:scale-95" onClick={() => setIsRightPanelActive(false)}>Sign In</button>
          </div>
          
          <div className="sliding-overlay-panel sliding-overlay-right">
            <h2 className="text-4xl font-extrabold mb-2 tracking-tight text-white drop-shadow-lg">New Here?</h2>
            <p className="text-sm mt-4 leading-relaxed mb-8 text-white/90 max-w-[280px]">Join the future of UI/UX. Sign up and start creating magic today.</p>
            <button className="sliding-ghost-btn hover:scale-105 active:scale-95" onClick={() => setIsRightPanelActive(true)}>Sign Up</button>
          </div>

        </div>
      </div>

    </div>
  );
}
