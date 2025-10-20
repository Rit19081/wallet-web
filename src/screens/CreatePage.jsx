import { useState } from 'react'
import { useUser } from '@clerk/clerk-react'
import { useNavigate } from 'react-router-dom'
import { API_URL } from '@/constants/api.js'
import { COLORS } from '@/constants/colors.js'


const CATEGORIES = [
  { id: 'food', name: 'Food & Drinks', icon: '🍔', color: '#f59e0b' },
  { id: 'shopping', name: 'Shopping', icon: '🛍️', color: '#8b5cf6' },
  { id: 'transportation', name: 'Transportation', icon: '🚗', color: '#06b6d4' },
  { id: 'entertainment', name: 'Entertainment', icon: '🎬', color: '#ec4899' },
  { id: 'bills', name: 'Bills', icon: '📄', color: '#ef4444' },
  { id: 'income', name: 'Income', icon: '💰', color: '#22c55e' },
  { id: 'other', name: 'Other', icon: '📦', color: '#6b7280' },
]

export function CreatePage() {
  const { user } = useUser()
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [isExpense, setIsExpense] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleCreate = async () => {
    setError('')
    if (!title.trim()) return setError('Please enter a transaction title')
    const amountNum = parseFloat(amount)
    if (!amount || isNaN(amountNum) || amountNum <= 0) return setError('Please enter a valid amount')
    if (!selectedCategory) return setError('Please select a category')

    setIsLoading(true)
    try {
      const formattedAmount = isExpense ? -Math.abs(amountNum) : Math.abs(amountNum)
      const response = await fetch(`${API_URL}/transactions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id: user?.id, title, amount: formattedAmount, category: selectedCategory }),
      })
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.error || 'Failed to create transaction')
      }
      navigate(-1)
    } catch (e) {
      setError(e.message || 'Failed to create transaction')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: COLORS.background,
      padding: '20px'
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        {/* Header */}
        <div className="card" style={{ 
          padding: '24px', 
          marginBottom: '32px',
          background: COLORS.card,
          border: `1px solid ${COLORS.border}`,
          display: 'flex', 
          alignItems: 'center', 
          gap: '16px' 
        }}>
          <button 
            onClick={() => navigate(-1)} 
            className="btn btn-secondary"
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px',
              padding: '12px 16px'
            }}
          >
            ← Back
          </button>
          <div>
            <h1 style={{ 
              margin: 0, 
              fontSize: '28px', 
              fontWeight: '700',
              color: COLORS.text
            }}>
              New Transaction
            </h1>
            <p style={{ 
              margin: '4px 0 0 0', 
              color: COLORS.textLight, 
              fontSize: '16px' 
            }}>
              Add a new income or expense to your wallet
            </p>
          </div>
          <div style={{ flex: 1 }} />
          <button 
            disabled={isLoading} 
            onClick={handleCreate} 
            className="btn btn-primary"
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px',
              padding: '12px 24px',
              fontSize: '16px',
              fontWeight: '600'
            }}
          >
            {isLoading ? (
              <>
                <div className="loading" style={{ width: '16px', height: '16px' }}></div>
                Saving...
              </>
            ) : (
              <>
                💾 Save Transaction
              </>
            )}
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="card" style={{ 
            background: 'rgba(239, 68, 68, 0.1)',
            border: '1px solid rgba(239, 68, 68, 0.2)',
            color: '#dc2626', 
            padding: '16px 20px', 
            marginBottom: '24px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            <span style={{ fontSize: '20px' }}>⚠️</span>
            <span style={{ fontWeight: '500' }}>{error}</span>
          </div>
        )}

        {/* Main Form */}
        <div className="card" style={{ 
          padding: '32px',
          background: COLORS.card,
          border: `1px solid ${COLORS.border}`
        }}>
          {/* Transaction Type Toggle */}
          <div style={{ marginBottom: '32px' }}>
            <label style={{ 
              display: 'block', 
              fontSize: '16px', 
              fontWeight: '600', 
              color: COLORS.text,
              marginBottom: '12px'
            }}>
              Transaction Type
            </label>
            <div style={{ 
              display: 'flex', 
              gap: '8px',
              background: `${COLORS.primary}20`,
              padding: '4px',
              borderRadius: '16px',
              width: 'fit-content'
            }}>
              <button 
                onClick={() => setIsExpense(true)} 
                className="btn"
                style={{ 
                  background: isExpense ? `linear-gradient(135deg, ${COLORS.expense} 0%, ${COLORS.expense}dd 100%)` : 'transparent',
                  color: isExpense ? 'white' : COLORS.textLight,
                  border: 'none',
                  padding: '12px 24px',
                  borderRadius: '12px',
                  fontWeight: '600',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                💸 Expense
              </button>
              <button 
                onClick={() => setIsExpense(false)} 
                className="btn"
                style={{ 
                  background: !isExpense ? `linear-gradient(135deg, ${COLORS.income} 0%, ${COLORS.income}dd 100%)` : 'transparent',
                  color: !isExpense ? 'white' : COLORS.textLight,
                  border: 'none',
                  padding: '12px 24px',
                  borderRadius: '12px',
                  fontWeight: '600',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                💰 Income
              </button>
            </div>
          </div>

          {/* Amount Input */}
          <div style={{ marginBottom: '32px' }}>
            <label style={{ 
              display: 'block', 
              fontSize: '16px', 
              fontWeight: '600', 
              color: '#374151',
              marginBottom: '12px'
            }}>
              Amount
            </label>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '12px',
              background: 'rgba(255, 255, 255, 0.8)',
              border: '2px solid rgba(102, 126, 234, 0.1)',
              borderRadius: '16px',
              padding: '4px 20px',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              focusWithin: {
                borderColor: '#667eea',
                boxShadow: '0 0 0 4px rgba(102, 126, 234, 0.1)'
              }
            }}>
              <span style={{ 
                fontSize: '24px', 
                fontWeight: '700',
                color: '#667eea'
              }}>
                $
              </span>
              <input 
                value={amount} 
                onChange={e => setAmount(e.target.value)} 
                placeholder="0.00" 
                inputMode="decimal" 
                className="input"
                style={{ 
                  border: 'none',
                  background: 'transparent',
                  fontSize: '20px',
                  fontWeight: '600',
                  padding: '16px 0',
                  outline: 'none',
                  flex: 1
                }}
              />
            </div>
          </div>

          {/* Title Input */}
          <div style={{ marginBottom: '32px' }}>
            <label style={{ 
              display: 'block', 
              fontSize: '16px', 
              fontWeight: '600', 
              color: '#374151',
              marginBottom: '12px'
            }}>
              Transaction Title
            </label>
            <input 
              value={title} 
              onChange={e => setTitle(e.target.value)} 
              placeholder="e.g., Coffee at Starbucks, Salary, Groceries..." 
              className="input"
              style={{ fontSize: '16px' }}
            />
          </div>

          {/* Category Selection */}
          <div>
            <label style={{ 
              display: 'block', 
              fontSize: '16px', 
              fontWeight: '600', 
              color: '#374151',
              marginBottom: '16px'
            }}>
              Category
            </label>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', 
              gap: '12px' 
            }}>
              {CATEGORIES.map(category => (
                <button 
                  key={category.id} 
                  onClick={() => setSelectedCategory(category.name)} 
                  className="btn"
                  style={{ 
                    padding: '16px 20px',
                    borderRadius: '16px',
                    border: selectedCategory === category.name ? 'none' : '2px solid rgba(102, 126, 234, 0.1)',
                    background: selectedCategory === category.name 
                      ? `linear-gradient(135deg, ${category.color} 0%, ${category.color}dd 100%)`
                      : 'rgba(255, 255, 255, 0.8)',
                    color: selectedCategory === category.name ? 'white' : '#374151',
                    textAlign: 'left',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    fontSize: '14px',
                    fontWeight: '600',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    boxShadow: selectedCategory === category.name 
                      ? `0 8px 25px ${category.color}40`
                      : '0 4px 15px rgba(0, 0, 0, 0.05)'
                  }}
                >
                  <span style={{ fontSize: '20px' }}>{category.icon}</span>
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}