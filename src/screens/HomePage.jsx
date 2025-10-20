import { useEffect, useState } from 'react'
import { useUser, SignedIn, SignOutButton } from '@clerk/clerk-react'
import { Link } from 'react-router-dom'
import { useTransactions } from '@/hooks/useTransactions.js'
import { formatDate } from '@/lib/utils.js'
import { COLORS } from '@/constants/colors.js'


export function HomePage() {
  const { user } = useUser()
  const [refreshing, setRefreshing] = useState(false)
  const { transactions, summary, isLoading, loadData, deleteTransaction } = useTransactions(user?.id)

  useEffect(() => { loadData() }, [loadData])

  const onRefresh = async () => {
    setRefreshing(true)
    await loadData()
    setRefreshing(false)
  }

  if (isLoading && !refreshing) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: '100vh',
        background: COLORS.background
      }}>
        <div className="card" style={{ padding: '40px', textAlign: 'center' }}>
          <div className="loading" style={{ margin: '0 auto 20px' }}></div>
          <p style={{ color: COLORS.textLight, fontSize: '16px' }}>Loading your wallet...</p>
        </div>
      </div>
    )
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: COLORS.background,
      padding: '20px'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <header className="card" style={{ 
          padding: '24px', 
          marginBottom: '32px',
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          background: COLORS.card,
          border: `1px solid ${COLORS.border}`
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '16px',
              background: COLORS.gradient,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: `0 8px 25px ${COLORS.primary}30`
            }}>
              <img src="/logo.png" alt="logo" style={{ height: '50px', width: '50px' }} />
            </div>
            <div>
              <div style={{ color: COLORS.textLight, fontSize: '14px', fontWeight: '500' }}>Welcome back,</div>
              <div style={{ 
                fontWeight: '700', 
                fontSize: '20px',
                color: COLORS.text
              }}>
                {user?.primaryEmailAddress?.emailAddress?.split('@')[0] || 'User'}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <Link to="/create" className="btn btn-primary">
              <span style={{ marginRight: '8px' }}>+</span>
              Add Transaction
            </Link>
            <SignedIn>
              <SignOutButton>
                <button className="btn btn-secondary">Sign out</button>
              </SignOutButton>
            </SignedIn>
          </div>
        </header>

        {/* Balance Card */}
        <div className="card" style={{ 
          padding: '32px', 
          marginBottom: '32px',
          background: COLORS.card,
          border: `1px solid ${COLORS.border}`,
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            top: '-50%',
            right: '-20%',
            width: '200px',
            height: '200px',
            background: COLORS.gradientLight,
            borderRadius: '50%',
            zIndex: 0
          }}></div>
          
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ 
              color: COLORS.textLight, 
              fontWeight: '600', 
              fontSize: '16px',
              marginBottom: '8px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              💰 Total Balance
            </div>
            <div style={{ 
              fontSize: '48px', 
              fontWeight: '800', 
              marginBottom: '24px',
              color: COLORS.text
            }}>
              ${Number(summary.balance).toFixed(2)}
            </div>
            
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', 
              gap: '24px' 
            }}>
              <div style={{
                padding: '20px',
                background: `${COLORS.income}20`,
                borderRadius: '16px',
                border: `1px solid ${COLORS.income}40`
              }}>
                <div style={{ color: COLORS.textLight, fontSize: '14px', fontWeight: '500', marginBottom: '4px' }}>
                  📈 Income
                </div>
                <div style={{ color: COLORS.income, fontWeight: '700', fontSize: '24px' }}>
                  +${Number(summary.income).toFixed(2)}
                </div>
              </div>
              
              <div style={{
                padding: '20px',
                background: `${COLORS.expense}20`,
                borderRadius: '16px',
                border: `1px solid ${COLORS.expense}40`
              }}>
                <div style={{ color: COLORS.textLight, fontSize: '14px', fontWeight: '500', marginBottom: '4px' }}>
                  📉 Expenses
                </div>
                <div style={{ color: COLORS.expense, fontWeight: '700', fontSize: '24px' }}>
                  -${Math.abs(Number(summary.expenses)).toFixed(2)}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Transactions Section */}
        <div className="card" style={{ 
          padding: '32px',
          background: COLORS.card,
          border: `1px solid ${COLORS.border}`
        }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            marginBottom: '24px' 
          }}>
            <h2 style={{ 
              margin: 0, 
              fontSize: '24px', 
              fontWeight: '700',
              color: COLORS.text
            }}>
              Recent Transactions
            </h2>
            <button 
              onClick={onRefresh} 
              className="btn btn-secondary"
              disabled={refreshing}
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '8px',
                opacity: refreshing ? 0.7 : 1
              }}
            >
              {refreshing ? (
                <>
                  <div className="loading" style={{ width: '16px', height: '16px' }}></div>
                  Refreshing...
                </>
              ) : (
                <>
                  🔄 Refresh
                </>
              )}
            </button>
          </div>

          {transactions.length === 0 ? (
            <div style={{ 
              textAlign: 'center', 
              padding: '60px 20px',
              color: COLORS.textLight
            }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>💳</div>
              <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '8px', color: COLORS.text }}>
                No transactions yet
              </h3>
              <p style={{ fontSize: '16px', marginBottom: '24px' }}>
                Start by adding your first transaction
              </p>
              <Link to="/create" className="btn btn-primary">
                Add Transaction
              </Link>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {transactions.map((item) => {
                const isIncome = Number(item.amount) > 0
                return (
                  <div 
                    key={item.id} 
                    className="card" 
                    style={{ 
                      padding: '20px',
                      background: COLORS.card,
                      border: `1px solid ${COLORS.border}`,
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'space-between',
                      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <div style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '12px',
                        background: isIncome 
                          ? `linear-gradient(135deg, ${COLORS.income} 0%, ${COLORS.income}dd 100%)`
                          : `linear-gradient(135deg, ${COLORS.expense} 0%, ${COLORS.expense}dd 100%)`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '20px',
                        color: 'white',
                        boxShadow: isIncome 
                          ? `0 8px 25px ${COLORS.income}30`
                          : `0 8px 25px ${COLORS.expense}30`
                      }}>
                        {isIncome ? '💰' : '💸'}
                      </div>
                      <div>
                        <div style={{ 
                          fontWeight: '700', 
                          fontSize: '16px',
                          color: COLORS.text,
                          marginBottom: '4px'
                        }}>
                          {item.title}
                        </div>
                        <div style={{ 
                          color: COLORS.textLight, 
                          fontSize: '14px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px'
                        }}>
                          <span style={{
                            background: isIncome ? `${COLORS.income}20` : `${COLORS.expense}20`,
                            color: isIncome ? COLORS.income : COLORS.expense,
                            padding: '4px 8px',
                            borderRadius: '8px',
                            fontSize: '12px',
                            fontWeight: '600'
                          }}>
                            {item.category}
                          </span>
                          <span>•</span>
                          <span>{formatDate(item.created_at)}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ 
                        color: isIncome ? COLORS.income : COLORS.expense, 
                        fontWeight: '700', 
                        fontSize: '18px',
                        textAlign: 'right'
                      }}>
                        {isIncome ? '+' : '-'}${Math.abs(Number(item.amount)).toFixed(2)}
                      </div>
                      <button 
                        onClick={() => deleteTransaction(item.id)} 
                        className="btn btn-danger"
                        style={{ 
                          padding: '8px 12px',
                          fontSize: '12px'
                        }}
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}