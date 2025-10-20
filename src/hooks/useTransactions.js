import { useCallback, useState } from 'react'
import { API_URL } from '@/constants/api.js'

export function useTransactions(userId) {
  const [transactions, setTransactions] = useState([])
  const [summary, setSummary] = useState({ balance: 0, income: 0, expenses: 0 })
  const [isLoading, setIsLoading] = useState(true)

  const fetchTransactions = useCallback(async () => {
    const response = await fetch(`${API_URL}/transactions/${userId}`)
    const data = await response.json()
    setTransactions(data)
  }, [userId])

  const fetchSummary = useCallback(async () => {
    const response = await fetch(`${API_URL}/transactions/summary/${userId}`)
    const data = await response.json()
    setSummary(data)
  }, [userId])

  const loadData = useCallback(async () => {
    if (!userId) return
    setIsLoading(true)
    try {
      await Promise.all([fetchTransactions(), fetchSummary()])
    } finally {
      setIsLoading(false)
    }
  }, [fetchTransactions, fetchSummary, userId])

  const deleteTransaction = async (id) => {
    const response = await fetch(`${API_URL}/transactions/${id}`, { method: 'DELETE' })
    if (!response.ok) throw new Error('Failed to delete transaction')
    await loadData()
    // For web, consider toast instead of alert; caller can handle UX
  }

  return { transactions, summary, isLoading, loadData, deleteTransaction }
}

