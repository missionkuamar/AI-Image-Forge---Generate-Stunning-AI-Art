import { initialWallet } from '../types'

const WALLET_KEY = 'crypto_trading_wallet'
const TRANSACTIONS_KEY = 'crypto_trading_transactions'

export const saveWallet = (wallet) => {
  localStorage.setItem(WALLET_KEY, JSON.stringify(wallet))
}

export const loadWallet = () => {
  const saved = localStorage.getItem(WALLET_KEY)
  if (saved) {
    return JSON.parse(saved)
  }
  return { ...initialWallet }
}

export const saveTransactions = (transactions) => {
  localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(transactions))
}

export const loadTransactions = () => {
  const saved = localStorage.getItem(TRANSACTIONS_KEY)
  if (saved) {
    return JSON.parse(saved)
  }
  return []
}

export const addTransaction = (transaction, wallet, setWallet, setTransactions) => {
  const { type, symbol, amount, price } = transaction
  const coin = symbol.split('/')[0]
  const cost = amount * price
  
  const newWallet = { ...wallet }
  
  if (type === 'BUY') {
    if (wallet.USDT >= cost) {
      newWallet.USDT -= cost
      newWallet[coin] = (newWallet[coin] || 0) + amount
    } else {
      return { success: false, error: 'Insufficient USDT balance' }
    }
  } else {
    if ((wallet[coin] || 0) >= amount) {
      newWallet[coin] = (newWallet[coin] || 0) - amount
      newWallet.USDT += cost
    } else {
      return { success: false, error: `Insufficient ${coin} balance` }
    }
  }
  
  const newTransaction = {
    id: Date.now(),
    timestamp: new Date().toISOString(),
    type,
    symbol,
    amount: parseFloat(amount.toFixed(6)),
    price: parseFloat(price.toFixed(2)),
    total: parseFloat(cost.toFixed(2)),
  }
  
  const updatedTransactions = [newTransaction, ...loadTransactions()]
  saveTransactions(updatedTransactions)
  saveWallet(newWallet)
  setWallet(newWallet)
  setTransactions(updatedTransactions)
  
  return { success: true }
}