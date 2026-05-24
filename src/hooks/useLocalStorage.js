import { useState, useEffect } from 'react'
import { loadWallet, loadTransactions, saveWallet, saveTransactions } from '../utils/storage'

export const useWallet = () => {
  const [wallet, setWallet] = useState(() => loadWallet())
  const [transactions, setTransactions] = useState(() => loadTransactions())
  
  useEffect(() => {
    saveWallet(wallet)
  }, [wallet])
  
  useEffect(() => {
    saveTransactions(transactions)
  }, [transactions])
  
  return { wallet, setWallet, transactions, setTransactions }
}