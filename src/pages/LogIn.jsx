import React from 'react';
import { useTranslation } from 'react-i18next';
import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded';
import { FcGoogle } from "react-icons/fc";
import { Link } from 'react-router-dom';

export default function LogIn() {
  const { t } = useTranslation();

  return (
    <div style={{ 
      minHeight: '75vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      padding: '60px 20px' 
    }}>
      
      <div style={{ 
        maxWidth: '450px', 
        width: '100%', 
        background: '#ffffff', 
        borderRadius: '24px', 
        padding: '40px', 
        boxShadow: '0px 10px 30px rgba(0,0,0,0.08)',
        border: '1px solid #DFE1E4FF'
      }}>
        
        {/* Logo */}
        <div style={{ 
          width: '55px', 
          height: '55px', 
          background: 'linear-gradient(135deg, #4F46E5FF 0%, #04B6D4FF 100%)', 
          borderRadius: '50%', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          margin: '0 auto 20px',
          boxShadow: '0 10px 25px rgba(99,102,241,.35)'
        }}>
          <SchoolRoundedIcon style={{ color: '#fff', fontSize: '28px' }} />
        </div>

        {/* Headings */}
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h2 style={{ margin: '0 0 10px 0', fontSize: '28px', color: '#1d1f23ff' }}>
            {t("Welcome Back")}
          </h2>
          <p style={{ margin: '0', color: '#94A3B8', fontSize: '15px' }}>
            {t("Log in to continue your learning journey.")}
          </p>
        </div>

        {/* Form */}
        <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Email Input */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '14px', fontWeight: '600', color: '#333' }}>
              {t("Email Address")}
            </label>
            <input 
              type="email" 
              placeholder={t("Enter your email")}
              style={{
                padding: '14px 16px',
                borderRadius: '12px',
                border: '1px solid #DFE1E4FF',
                background: '#F6F7F9FF',
                fontSize: '15px',
                outline: 'none',
                color: '#1d1f23ff',
                transition: 'all 0.3s'
              }}
              onFocus={(e) => e.target.style.borderColor = '#4F46E5FF'}
              onBlur={(e) => e.target.style.borderColor = '#DFE1E4FF'}
            />
          </div>

          {/* Password Input */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '14px', fontWeight: '600', color: '#333' }}>
              {t("Password")}
            </label>
            <input 
              type="password" 
              placeholder={t("Enter your password")}
              style={{
                padding: '14px 16px',
                borderRadius: '12px',
                border: '1px solid #DFE1E4FF',
                background: '#F6F7F9FF',
                fontSize: '15px',
                outline: 'none',
                color: '#1d1f23ff',
                transition: 'all 0.3s'
              }}
              onFocus={(e) => e.target.style.borderColor = '#4F46E5FF'}
              onBlur={(e) => e.target.style.borderColor = '#DFE1E4FF'}
            />
          </div>

          {/* Options (Remember me & Forgot Password) */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', color: '#666' }}>
              <input type="checkbox" style={{ accentColor: '#4F46E5FF', width: '16px', height: '16px', cursor: 'pointer' }} />
              {t("Remember me")}
            </label>
            <a href="#" style={{ color: '#4F46E5FF', fontWeight: '600', textDecoration: 'none' }}>
              {t("Forgot Password?")}
            </a>
          </div>

          {/* Submit Button */}
          <button 
            type="button" 
            style={{
              background: 'linear-gradient(105deg, #4f46e5ff 0%, #04b6d4ff 100%)',
              color: '#fff',
              padding: '14px',
              borderRadius: '12px',
              fontSize: '16px',
              fontWeight: '600',
              border: 'none',
              cursor: 'pointer',
              marginTop: '10px',
              boxShadow: '0px 10px 15px rgba(79, 70, 229, 0.2)',
              transition: 'all 0.3s'
            }}
            onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
            onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
          >
            {t("Log In")}
          </button>
        </form>

        {/* Divider */}
        <div style={{ display: 'flex', alignItems: 'center', margin: '25px 0', color: '#94A3B8' }}>
          <hr style={{ flex: 1, border: 'none', height: '1px', background: '#DFE1E4FF' }} />
          <span style={{ padding: '0 15px', fontSize: '13px' }}>{t("Or continue with")}</span>
          <hr style={{ flex: 1, border: 'none', height: '1px', background: '#DFE1E4FF' }} />
        </div>

        {/* Google Login Button */}
        <button style={{
          width: '100%',
          padding: '12px',
          background: '#fff',
          border: '1px solid #DFE1E4FF',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '10px',
          fontSize: '15px',
          fontWeight: '600',
          color: '#333',
          cursor: 'pointer',
          transition: 'all 0.3s'
        }}
        onMouseOver={(e) => e.target.style.background = '#F6F7F9FF'}
        onMouseOut={(e) => e.target.style.background = '#fff'}
        >
          <FcGoogle style={{ fontSize: '22px' }} />
          {t("Google")}
        </button>

        {/* Sign Up Link */}
        <p style={{ textAlign: 'center', marginTop: '30px', fontSize: '14px', color: '#666' }}>
          {t("Don't have an account?")} <Link to="/signup" style={{ color: '#4F46E5FF', fontWeight: '600', textDecoration: 'none' }}>{t("Sign up")}</Link>
        </p>

      </div>
    </div>
  )
}