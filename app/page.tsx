'use client'

import { useEffect, useState } from 'react'
import styles from './page.module.css'

export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <main className={styles.container}>
      <div className={styles.sky}>
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className={styles.star}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              opacity: Math.random() * 0.5 + 0.3
            }}
          />
        ))}
      </div>

      <div className={`${styles.couple} ${mounted ? styles.animated : ''}`}>
        <svg viewBox="0 0 400 500" className={styles.illustration}>
          {/* Woman's dress */}
          <g className={styles.woman}>
            <path
              d="M 200 220 Q 190 240 185 270 L 175 340 Q 173 360 175 380 L 180 420 Q 182 435 185 450 L 165 448 Q 163 430 160 410 L 155 370 Q 150 340 145 310 L 135 260 Q 130 235 125 220 Q 150 200 175 195 Q 187 205 200 220 Z"
              fill="#6b7c4a"
              className={styles.dressLeft}
            />
            <path
              d="M 200 220 Q 210 240 215 270 L 225 340 Q 227 360 225 380 L 220 420 Q 218 435 215 450 L 235 448 Q 237 430 240 410 L 245 370 Q 250 340 255 310 L 265 260 Q 270 235 275 220 Q 250 200 225 195 Q 213 205 200 220 Z"
              fill="#7a8f58"
              className={styles.dressRight}
            />

            {/* Lace details */}
            <circle cx="200" cy="230" r="2" fill="#4a5c32" opacity="0.6" />
            <circle cx="195" cy="245" r="1.5" fill="#4a5c32" opacity="0.6" />
            <circle cx="205" cy="245" r="1.5" fill="#4a5c32" opacity="0.6" />
            <circle cx="190" cy="260" r="2" fill="#4a5c32" opacity="0.6" />
            <circle cx="210" cy="260" r="2" fill="#4a5c32" opacity="0.6" />

            {/* Woman's body and head */}
            <ellipse cx="200" cy="185" rx="22" ry="28" fill="#f4d4c0" />
            <circle cx="200" cy="170" r="18" fill="#f4d4c0" />

            {/* Auburn hair */}
            <path d="M 185 165 Q 182 155 183 145 Q 185 135 190 130 Q 195 125 200 123 Q 205 125 210 130 Q 215 135 217 145 Q 218 155 215 165 Z" fill="#8b4513" />
            <path d="M 183 145 Q 180 155 178 168 L 183 180 Q 185 175 185 165 Z" fill="#a0522d" />
            <path d="M 217 145 Q 220 155 222 168 L 217 180 Q 215 175 215 165 Z" fill="#a0522d" />

            {/* Face details */}
            <circle cx="195" cy="168" r="2" fill="#654321" />
            <circle cx="205" cy="168" r="2" fill="#654321" />
            <path d="M 198 175 Q 200 177 202 175" stroke="#b8866b" strokeWidth="1.5" fill="none" />

            {/* Woman's arms - outstretched */}
            <g className={styles.armLeft}>
              <rect x="150" y="200" width="35" height="12" rx="6" fill="#f4d4c0" transform="rotate(-25 167 206)" />
              <ellipse cx="150" cy="206" rx="8" ry="8" fill="#f4d4c0" />
            </g>
            <g className={styles.armRight}>
              <rect x="215" y="200" width="35" height="12" rx="6" fill="#f4d4c0" transform="rotate(25 233 206)" />
              <ellipse cx="250" cy="206" rx="8" ry="8" fill="#f4d4c0" />
            </g>
          </g>

          {/* Man behind */}
          <g className={styles.man}>
            {/* Man's coat */}
            <path
              d="M 195 200 L 188 240 L 185 280 Q 183 300 185 320 L 188 360 Q 190 380 192 400 L 175 398 Q 172 375 170 350 L 168 310 Q 165 275 163 240 L 160 210 Q 165 195 180 190 Q 187 193 195 200 Z"
              fill="#2c2c2c"
              opacity="0.8"
            />
            <path
              d="M 205 200 L 212 240 L 215 280 Q 217 300 215 320 L 212 360 Q 210 380 208 400 L 225 398 Q 228 375 230 350 L 232 310 Q 235 275 237 240 L 240 210 Q 235 195 220 190 Q 213 193 205 200 Z"
              fill="#1a1a1a"
              opacity="0.8"
            />

            {/* Man's head (partially visible) */}
            <ellipse cx="200" cy="175" rx="16" ry="20" fill="#e8c4a8" opacity="0.7" />
            <circle cx="200" cy="160" r="14" fill="#e8c4a8" opacity="0.7" />

            {/* Dark hair */}
            <ellipse cx="200" cy="150" rx="15" ry="12" fill="#1a1a1a" opacity="0.7" />
          </g>

          {/* Floating particles */}
          <g className={styles.particles}>
            <circle cx="280" cy="200" r="3" fill="#ffffff" opacity="0.6" className={styles.particle1} />
            <circle cx="120" cy="250" r="2" fill="#ffffff" opacity="0.5" className={styles.particle2} />
            <circle cx="300" cy="300" r="2.5" fill="#ffffff" opacity="0.7" className={styles.particle3} />
            <circle cx="100" cy="180" r="2" fill="#ffffff" opacity="0.4" className={styles.particle4} />
          </g>
        </svg>

        <h1 className={styles.title}>Freedom & Happiness</h1>
        <p className={styles.subtitle}>A moment of pure joy, suspended in time</p>
      </div>

      <div className={styles.clouds}>
        <div className={styles.cloud} style={{ left: '10%', animationDelay: '0s' }}></div>
        <div className={styles.cloud} style={{ left: '40%', animationDelay: '4s' }}></div>
        <div className={styles.cloud} style={{ left: '70%', animationDelay: '2s' }}></div>
      </div>
    </main>
  )
}
