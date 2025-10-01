'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false)
  const [chatOpen, setChatOpen] = useState(false)
  const [chatMessages, setChatMessages] = useState([
    { sender: 'bot', message: 'Hi! 👋 How can I help you with your notarization today?' }
  ])
  const [currentMessage, setCurrentMessage] = useState('')
  const [userEmail, setUserEmail] = useState('')
  const [hasProvidedEmail, setHasProvidedEmail] = useState(false)
  const router = useRouter()

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleSendMessage = async () => {
    if (!currentMessage.trim()) return

    // Add user message
    const userMsg = { sender: 'user', message: currentMessage }
    setChatMessages(prev => [...prev, userMsg])

    // Send to email if important
    if (currentMessage.length > 20) {
      await fetch('/api/chat-message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: currentMessage,
          email: userEmail || 'Not provided',
          timestamp: new Date().toLocaleString()
        })
      })
    }

    // Improved bot responses
    const lowerMessage = currentMessage.toLowerCase()
    let botResponse = ''

    // Check for email in message
    const emailRegex = /[\w.-]+@[\w.-]+\.\w+/
    const foundEmail = currentMessage.match(emailRegex)
    if (foundEmail && !hasProvidedEmail) {
      setUserEmail(foundEmail[0])
      setHasProvidedEmail(true)
      botResponse = `Thanks! I've saved your email (${foundEmail[0]}). How can I help you today?`
    }
    // Price inquiries
    else if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('how much')) {
      botResponse = '💰 Our pricing is simple:\n• Standard: $25 (same day)\n• Priority: $45 (30 minutes)\n• Emergency: $75 (immediate 24/7)\n\nAll prices include document processing and delivery!'
    }
    // Scheduling
    else if (lowerMessage.includes('schedule') || lowerMessage.includes('appointment') || lowerMessage.includes('book')) {
      botResponse = '📅 Ready to book? Click the "Get Started" button at the top, or I can help you understand the process. We have appointments available today!'
    }
    // Documents
    else if (lowerMessage.includes('document') || lowerMessage.includes('notarize what')) {
      botResponse = '📄 We notarize all document types:\n• Power of Attorney\n• Real Estate Deeds\n• Wills & Trusts\n• Affidavits\n• Financial Documents\n• Medical Forms\n• And more!\n\nDo you have a specific document in mind?'
    }
    // Process
    else if (lowerMessage.includes('how') || lowerMessage.includes('process') || lowerMessage.includes('work')) {
      botResponse = '✨ Our process is super simple:\n1️⃣ Upload your document\n2️⃣ Quick ID verification (2 min)\n3️⃣ Video call with notary\n4️⃣ E-sign and done!\n\nTotal time: Usually under 15 minutes!'
    }
    // Arizona specific
    else if (lowerMessage.includes('arizona') || lowerMessage.includes('az') || lowerMessage.includes('state')) {
      botResponse = '🌵 Yes! We exclusively serve Arizona residents. You must be physically in Arizona during notarization. We\'re fully compliant with AZ state law.'
    }
    // Become a notary
    else if (lowerMessage.includes('become') || lowerMessage.includes('join') || lowerMessage.includes('work')) {
      botResponse = '💼 Interested in becoming a notary? Great! You can earn $45-150/hour from home. Click "Become a Notary" in the menu or visit /become-notary to apply!'
    }
    // Contact
    else if (lowerMessage.includes('contact') || lowerMessage.includes('phone') || lowerMessage.includes('email')) {
      if (!hasProvidedEmail) {
        botResponse = '📞 You can reach us at:\n• Email: directnotaryllc@gmail.com\n• Phone: (480) 555-0123\n\nBTW, what\'s your email so I can send you more info?'
      } else {
        botResponse = '📞 Contact us anytime:\n• Email: directnotaryllc@gmail.com\n• Phone: (480) 555-0123\n\nWe\'ll also send info to your email!'
      }
    }
    // Hours
    else if (lowerMessage.includes('hour') || lowerMessage.includes('when') || lowerMessage.includes('time')) {
      botResponse = '🕐 We offer:\n• Standard hours: 8am-6pm\n• Priority service: 6am-10pm\n• Emergency: 24/7/365!\n\nWhat time works best for you?'
    }
    // Requirements
    else if (lowerMessage.includes('need') || lowerMessage.includes('require') || lowerMessage.includes('bring')) {
      botResponse = '✅ You\'ll need:\n• Valid Arizona ID\n• Document to notarize\n• Webcam & internet\n• About 15 minutes\n\nThat\'s it! Super easy.'
    }
    // Greeting variations
    else if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
      if (!hasProvidedEmail) {
        botResponse = 'Hello! 👋 Welcome to DirectNotary Arizona! Before we start, what\'s your email address so I can send you helpful information?'
      } else {
        botResponse = 'Hi again! What can I help you with today?'
      }
    }
    // Default
    else {
      const responses = [
        'I can help with pricing, scheduling, documents, or the notarization process. What would you like to know?',
        'Feel free to ask about our services, pricing, or how to get started!',
        'I\'m here to help! Try asking about pricing, documents we notarize, or how to book.',
        !hasProvidedEmail ? 'I\'d love to help! First, what\'s your email so I can send you information?' : 'What else can I help you with today?'
      ]
      botResponse = responses[Math.floor(Math.random() * responses.length)]
    }

    // Add bot response after delay
    setTimeout(() => {
      setChatMessages(prev => [...prev, { sender: 'bot', message: botResponse }])
    }, 1000)

    setCurrentMessage('')
  }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(to bottom right, #1a0033, #000000, #33001a)', position: 'relative', overflow: 'hidden' }}>
      
      {/* Animated Background Blobs */}
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 0 }}>
        <div className="animate-blob" style={{
          position: 'absolute',
          top: '-100px',
          left: '-100px',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(147, 51, 234, 0.3) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(40px)'
        }}></div>
        <div className="animate-blob" style={{
          position: 'absolute',
          top: '50%',
          right: '-100px',
          width: '350px',
          height: '350px',
          background: 'radial-gradient(circle, rgba(236, 72, 153, 0.3) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(40px)',
          animationDelay: '2s'
        }}></div>
        <div className="animate-blob" style={{
          position: 'absolute',
          bottom: '-100px',
          left: '30%',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(40px)',
          animationDelay: '4s'
        }}></div>
      </div>

      {/* Enhanced Navigation */}
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        background: 'rgba(10, 10, 10, 0.7)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(147, 51, 234, 0.2)'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{
              width: '40px',
              height: '40px',
              background: 'linear-gradient(135deg, #9333ea, #ec4899)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 20px rgba(147, 51, 234, 0.5)'
            }}>
              <span style={{ fontSize: '24px' }}>🔏</span>
            </div>
            <div>
              <span style={{ fontSize: '24px', fontWeight: 'bold', color: 'white' }}>DirectNotary</span>
              <span style={{ fontSize: '16px', color: '#9333ea', marginLeft: '8px' }}>AZ</span>
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            <button onClick={() => scrollToSection('services')} style={{ background: 'none', border: 'none', color: '#d1d5db', cursor: 'pointer', fontSize: '15px' }}>Services</button>
            <button onClick={() => scrollToSection('how')} style={{ background: 'none', border: 'none', color: '#d1d5db', cursor: 'pointer', fontSize: '15px' }}>Process</button>
            <button onClick={() => scrollToSection('pricing')} style={{ background: 'none', border: 'none', color: '#d1d5db', cursor: 'pointer', fontSize: '15px' }}>Pricing</button>
            
            <Link href="/become-notary" style={{
              padding: '8px 16px',
              background: 'transparent',
              border: '1px solid rgba(147, 51, 234, 0.5)',
              borderRadius: '20px',
              color: '#9333ea',
              textDecoration: 'none',
              fontSize: '14px',
              transition: 'all 0.3s'
            }}>
              Become a Notary
            </Link>
            
            <Link href="/dashboard" style={{
              padding: '8px 16px',
              background: 'rgba(147, 51, 234, 0.2)',
              border: '1px solid rgba(147, 51, 234, 0.4)',
              borderRadius: '20px',
              color: '#ec4899',
              textDecoration: 'none',
              fontSize: '14px'
            }}>
              Dashboard
            </Link>
            
            <Link href="/book" style={{
              padding: '10px 24px',
              background: 'linear-gradient(135deg, #9333ea, #ec4899)',
              color: 'white',
              border: 'none',
              borderRadius: '25px',
              fontWeight: 'bold',
              cursor: 'pointer',
              boxShadow: '0 4px 15px rgba(147, 51, 234, 0.4)',
              textDecoration: 'none',
              display: 'inline-block'
            }}>
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 10, paddingTop: '80px' }}>
        <div style={{ textAlign: 'center', padding: '0 2rem', maxWidth: '1200px' }}>
          {/* Arizona Badge */}
          <div className="animate-pulse-glow" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '8px 20px',
            background: 'rgba(239, 68, 68, 0.2)',
            border: '1px solid rgba(239, 68, 68, 0.4)',
            borderRadius: '50px',
            marginBottom: '2rem'
          }}>
            <span>🌵</span>
            <span style={{ color: 'white', fontSize: '14px' }}>Now Serving Arizona Residents</span>
          </div>

          <h1 style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', fontWeight: 'bold', lineHeight: '1.1', marginBottom: '1rem' }}>
            <span style={{ color: 'white', display: 'block' }}>Arizona's #1</span>
            <span style={{
              display: 'block',
              background: 'linear-gradient(135deg, #9333ea, #ec4899, #3b82f6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>Online Notary</span>
            <span style={{ color: 'white', display: 'block' }}>Service</span>
          </h1>

          <p style={{ fontSize: '1.5rem', color: '#9ca3af', marginBottom: '3rem', maxWidth: '800px', margin: '0 auto 3rem' }}>
            Fully compliant with Arizona Revised Statutes. Get your documents notarized from anywhere in Arizona in minutes.
          </p>

          {/* CTA Buttons */}
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginBottom: '3rem', flexWrap: 'wrap' }}>
            <Link href="/book" style={{
              padding: '16px 32px',
              background: 'linear-gradient(135deg, #9333ea, #ec4899)',
              color: 'white',
              border: 'none',
              borderRadius: '30px',
              fontSize: '18px',
              fontWeight: 'bold',
              cursor: 'pointer',
              boxShadow: '0 10px 30px rgba(147, 51, 234, 0.4)',
              textDecoration: 'none',
              display: 'inline-block'
            }}>
              Start Notarization → 
            </Link>
            <button onClick={() => scrollToSection('how')} style={{
              padding: '16px 32px',
              background: 'transparent',
              color: 'white',
              border: '2px solid rgba(147, 51, 234, 0.5)',
              borderRadius: '30px',
              fontSize: '18px',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}>
              How It Works
            </button>
          </div>

          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem', maxWidth: '800px', margin: '0 auto' }}>
            {[
              { label: 'Active Now', value: '2,847', icon: '🟢' },
              { label: 'Avg Wait Time', value: '47 sec', icon: '⚡' },
              { label: 'Success Rate', value: '99.9%', icon: '✨' },
              { label: 'Trust Score', value: '4.98/5', icon: '⭐' }
            ].map((stat, index) => (
              <div key={index} style={{
                padding: '1rem',
                background: 'rgba(147, 51, 234, 0.1)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(147, 51, 234, 0.2)',
                borderRadius: '20px',
                transition: 'transform 0.3s',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                <div style={{ fontSize: '24px', marginBottom: '0.5rem' }}>{stat.icon}</div>
                <div style={{ fontSize: '24px', fontWeight: 'bold', color: 'white' }}>{stat.value}</div>
                <div style={{ fontSize: '12px', color: '#9ca3af' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" style={{ padding: '80px 20px', position: 'relative', zIndex: 10 }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '3rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '3rem', color: 'white' }}>
            Arizona RON Services
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {[
              { title: 'Express Service', price: '$45', desc: 'Available within 30 minutes', icon: '⚡' },
              { title: 'Standard Service', price: '$25', desc: 'Same day scheduling', icon: '📄' },
              { title: 'After Hours', price: '$75', desc: '24/7 emergency service', icon: '🌙' }
            ].map((service, index) => (
              <div key={index} style={{
                padding: '2rem',
                background: 'rgba(147, 51, 234, 0.1)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(147, 51, 234, 0.3)',
                borderRadius: '24px',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)'
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(147, 51, 234, 0.3)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
              }}
              >
                <div style={{ fontSize: '48px', marginBottom: '1rem' }}>{service.icon}</div>
                <h3 style={{ fontSize: '24px', fontWeight: 'bold', color: 'white', marginBottom: '0.5rem' }}>{service.title}</h3>
                <p style={{ color: '#9ca3af', marginBottom: '1rem' }}>{service.desc}</p>
                <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#ec4899' }}>{service.price}</div>
                <Link href="/book" style={{
                  display: 'inline-block',
                  marginTop: '1rem',
                  padding: '10px 20px',
                  background: 'linear-gradient(135deg, #9333ea, #ec4899)',
                  color: 'white',
                  borderRadius: '20px',
                  textDecoration: 'none',
                  fontSize: '14px',
                  fontWeight: 'bold'
                }}>
                  Book Now
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how" style={{ padding: '80px 20px', position: 'relative', zIndex: 10, background: 'rgba(0, 0, 0, 0.3)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '3rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '3rem', color: 'white' }}>
            How It Works in Arizona
          </h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            {[
              { step: '1', title: 'Verify Arizona Residency', desc: 'Confirm you are located in Arizona', icon: '🌵' },
              { step: '2', title: 'Upload Document', desc: 'Securely upload your document', icon: '📤' },
              { step: '3', title: 'ID Verification', desc: 'Quick Arizona ID check', icon: '🆔' },
              { step: '4', title: 'Video Session', desc: 'Meet with AZ licensed notary', icon: '📹' },
              { step: '5', title: 'E-Sign & Notarize', desc: 'Complete the notarization', icon: '✍️' },
              { step: '6', title: 'Receive Document', desc: 'Get your notarized document instantly', icon: '✅' }
            ].map((item) => (
              <div key={item.step} style={{
                padding: '1.5rem',
                background: 'rgba(147, 51, 234, 0.1)',
                border: '1px solid rgba(147, 51, 234, 0.2)',
                borderRadius: '16px',
                textAlign: 'center',
                transition: 'transform 0.3s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                <div style={{ fontSize: '32px', marginBottom: '0.5rem' }}>{item.icon}</div>
                <div style={{ color: '#9333ea', fontSize: '14px', marginBottom: '0.5rem' }}>Step {item.step}</div>
                <h3 style={{ color: 'white', fontSize: '18px', marginBottom: '0.5rem' }}>{item.title}</h3>
                <p style={{ color: '#9ca3af', fontSize: '14px' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" style={{ padding: '80px 20px', position: 'relative', zIndex: 10 }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '3rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '3rem', color: 'white' }}>
            Simple Arizona Pricing
          </h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            {[
              {
                name: 'Basic',
                price: '$25',
                features: ['Single document', 'Business hours', 'Email delivery', 'Arizona compliant'],
                popular: false
              },
              {
                name: 'Priority',
                price: '$45',
                features: ['Multiple documents', 'Priority scheduling', 'Video recording', 'Express delivery'],
                popular: true
              },
              {
                name: 'Emergency',
                price: '$75',
                features: ['24/7 availability', 'Immediate service', 'Hospital/home visits', 'Priority support'],
                popular: false
              }
            ].map((plan) => (
              <div key={plan.name} style={{
                padding: '2rem',
                background: plan.popular ? 'linear-gradient(135deg, rgba(147, 51, 234, 0.2), rgba(236, 72, 153, 0.2))' : 'rgba(147, 51, 234, 0.1)',
                border: plan.popular ? '2px solid #9333ea' : '1px solid rgba(147, 51, 234, 0.2)',
                borderRadius: '24px',
                position: 'relative',
                transition: 'transform 0.3s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                {plan.popular && (
                  <div style={{
                    position: 'absolute',
                    top: '-12px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: 'linear-gradient(135deg, #9333ea, #ec4899)',
                    padding: '4px 16px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    color: 'white',
                    fontWeight: 'bold'
                  }}>
                    MOST POPULAR
                  </div>
                )}
                <h3 style={{ fontSize: '24px', color: 'white', marginBottom: '0.5rem' }}>{plan.name}</h3>
                <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#ec4899', marginBottom: '1.5rem' }}>{plan.price}</div>
                <ul style={{ marginBottom: '2rem', listStyle: 'none', padding: 0 }}>
                  {plan.features.map((feature, i) => (
                    <li key={i} style={{ color: '#d1d5db', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ color: '#10b981' }}>✓</span> {feature}
                    </li>
                  ))}
                </ul>
                <Link href="/book" style={{
                  display: 'block',
                  textAlign: 'center',
                  padding: '12px',
                  background: plan.popular ? 'linear-gradient(135deg, #9333ea, #ec4899)' : 'transparent',
                  border: plan.popular ? 'none' : '1px solid #9333ea',
                  borderRadius: '20px',
                  color: 'white',
                  textDecoration: 'none',
                  fontWeight: 'bold'
                }}>
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '40px 20px', borderTop: '1px solid rgba(147, 51, 234, 0.2)', position: 'relative', zIndex: 10 }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
          <p style={{ color: '#9ca3af', marginBottom: '1rem' }}>© 2024 DirectNotary Arizona. Licensed & Insured.</p>
          <p style={{ color: '#6b7280', fontSize: '14px' }}>
            Currently serving Arizona residents only. Fully compliant with Arizona Revised Statutes §41-371 through §41-381.
          </p>
          <div style={{ marginTop: '2rem', display: 'flex', gap: '2rem', justifyContent: 'center' }}>
            <Link href="/become-notary" style={{ color: '#9333ea', textDecoration: 'none' }}>Become a Notary</Link>
            <Link href="/dashboard" style={{ color: '#9333ea', textDecoration: 'none' }}>Admin Dashboard</Link>
            <a href="mailto:directnotaryllc@gmail.com" style={{ color: '#9333ea', textDecoration: 'none' }}>Contact Us</a>
          </div>
        </div>
      </footer>

      {/* Live Chatbot */}
      <div style={{ position: 'fixed', bottom: '20px', right: '20px', zIndex: 1100 }}>
        {/* Chat Button */}
        {!chatOpen && (
          <button
            onClick={() => setChatOpen(true)}
            style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #9333ea, #ec4899)',
              border: 'none',
              boxShadow: '0 10px 30px rgba(147, 51, 234, 0.4)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '24px',
              transition: 'transform 0.3s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            💬
          </button>
        )}

        {/* Chat Window */}
        {chatOpen && (
          <div style={{
            width: '350px',
            height: '500px',
            background: 'rgba(10, 10, 10, 0.95)',
            border: '1px solid rgba(147, 51, 234, 0.3)',
            borderRadius: '20px',
            display: 'flex',
            flexDirection: 'column',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.5)'
          }}>
            {/* Chat Header */}
            <div style={{
              padding: '1rem',
              background: 'linear-gradient(135deg, #9333ea, #ec4899)',
              borderRadius: '20px 20px 0 0',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div>
                <h4 style={{ color: 'white', margin: 0 }}>DirectNotary Support</h4>
                <p style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '12px', margin: 0 }}>Online now</p>
              </div>
              <button
                onClick={() => setChatOpen(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'white',
                  fontSize: '20px',
                  cursor: 'pointer'
                }}
              >
                ✕
              </button>
            </div>

            {/* Chat Messages */}
            <div style={{
              flex: 1,
              overflowY: 'auto',
              padding: '1rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem'
            }}>
              {chatMessages.map((msg, index) => (
                <div
                  key={index}
                  style={{
                    padding: '10px 15px',
                    borderRadius: '15px',
                    background: msg.sender === 'bot' 
                      ? 'rgba(147, 51, 234, 0.2)'
                      : 'linear-gradient(135deg, #9333ea, #ec4899)',
                    alignSelf: msg.sender === 'bot' ? 'flex-start' : 'flex-end',
                    maxWidth: '80%'
                  }}
                >
                  <p style={{ color: 'white', margin: 0, fontSize: '14px', whiteSpace: 'pre-wrap' }}>{msg.message}</p>
                </div>
              ))}
            </div>

            {/* Chat Input */}
            <div style={{
              padding: '1rem',
              borderTop: '1px solid rgba(147, 51, 234, 0.2)',
              display: 'flex',
              gap: '0.5rem'
            }}>
              <input
                type="text"
                value={currentMessage}
                onChange={(e) => setCurrentMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Type your message..."
                style={{
                  flex: 1,
                  padding: '10px',
                  background: 'rgba(147, 51, 234, 0.1)',
                  border: '1px solid rgba(147, 51, 234, 0.3)',
                  borderRadius: '10px',
                  color: 'white',
                  fontSize: '14px'
                }}
              />
              <button
                onClick={handleSendMessage}
                style={{
                  padding: '10px 20px',
                  background: 'linear-gradient(135deg, #9333ea, #ec4899)',
                  border: 'none',
                  borderRadius: '10px',
                  color: 'white',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}
              >
                Send
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}