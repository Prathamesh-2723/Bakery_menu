import { useCallback, useEffect, useMemo, useState } from 'react'
import { CartContext } from './useCart'

const STORAGE_KEY = 'bakery_qr_cart_v1'

const DEFAULT_STATE = {
  items: [], // [{ id, name, price, image, emoji, type, eggless, quantity }]
  orderType: 'dine-in', // 'dine-in' | 'takeaway' | 'delivery'
  tableNumber: '',
  notes: '',
  customer: {
    name: '',
    phone: '',
    address: '',
  },
}

function getTableParam(searchString) {
  const params = new URLSearchParams(searchString || '')
  const tableParam = params.get('table')
  if (tableParam && /^\d+$/.test(tableParam.trim())) {
    return String(parseInt(tableParam.trim(), 10))
  }
  return ''
}

function readStoredState() {
  if (typeof window === 'undefined') return DEFAULT_STATE
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : {}
    const urlTable = getTableParam(window.location.search)
    return {
      ...DEFAULT_STATE,
      ...parsed,
      items: Array.isArray(parsed.items) ? parsed.items : [],
      orderType: urlTable ? 'dine-in' : parsed.orderType || DEFAULT_STATE.orderType,
      tableNumber: urlTable || parsed.tableNumber || '',
      customer: {
        ...DEFAULT_STATE.customer,
        ...(parsed.customer || {}),
      },
    }
  } catch {
    return DEFAULT_STATE
  }
}

export function CartProvider({ children }) {
  const [state, setState] = useState(readStoredState)
  const [isCartOpen, setIsCartOpen] = useState(false)

  const syncTableFromSearch = useCallback((searchString) => {
    const cleanTable = getTableParam(searchString)
    if (cleanTable) {
      setState((prev) => {
        if (prev.orderType === 'dine-in' && prev.tableNumber === cleanTable) {
          return prev
        }
        return {
          ...prev,
          orderType: 'dine-in',
          tableNumber: cleanTable,
        }
      })
    }
  }, [])

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // Ignore storage quota errors
    }
  }, [state])

  const addItem = useCallback((menuItem) => {
    if (!menuItem?.available) return
    setState((prev) => {
      const existing = prev.items.find((i) => i.id === menuItem.id)
      if (existing) {
        return {
          ...prev,
          items: prev.items.map((i) =>
            i.id === menuItem.id ? { ...i, quantity: i.quantity + 1 } : i,
          ),
        }
      }
      return {
        ...prev,
        items: [
          ...prev.items,
          {
            id: menuItem.id,
            name: menuItem.name,
            price: menuItem.price,
            image: menuItem.image,
            emoji: menuItem.emoji,
            type: menuItem.type,
            eggless: menuItem.eggless,
            quantity: 1,
          },
        ],
      }
    })
  }, [])

  const updateQuantity = useCallback((id, delta) => {
    setState((prev) => ({
      ...prev,
      items: prev.items
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    }))
  }, [])

  const removeItem = useCallback((id) => {
    setState((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.id !== id),
    }))
  }, [])

  const clearCart = useCallback(() => {
    setState((prev) => ({ ...prev, items: [], notes: '' }))
  }, [])

  const setOrderType = useCallback((orderType) => {
    setState((prev) => ({ ...prev, orderType }))
  }, [])

  const setTableNumber = useCallback((tableNumber) => {
    setState((prev) => ({ ...prev, tableNumber }))
  }, [])

  const setNotes = useCallback((notes) => {
    setState((prev) => ({ ...prev, notes }))
  }, [])

  const setCustomerField = useCallback((field, value) => {
    setState((prev) => ({
      ...prev,
      customer: { ...prev.customer, [field]: value },
    }))
  }, [])

  const quantityMap = useMemo(() => {
    const map = {}
    for (const item of state.items) {
      map[item.id] = item.quantity
    }
    return map
  }, [state.items])

  const totalItems = useMemo(
    () => state.items.reduce((sum, item) => sum + item.quantity, 0),
    [state.items],
  )

  const subtotal = useMemo(
    () => state.items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [state.items],
  )

  const value = useMemo(
    () => ({
      items: state.items,
      orderType: state.orderType,
      tableNumber: state.tableNumber,
      notes: state.notes,
      customer: state.customer,
      quantityMap,
      totalItems,
      subtotal,
      isCartOpen,
      setIsCartOpen,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      setOrderType,
      setTableNumber,
      setNotes,
      setCustomerField,
      syncTableFromSearch,
    }),
    [
      state,
      quantityMap,
      totalItems,
      subtotal,
      isCartOpen,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      setOrderType,
      setTableNumber,
      setNotes,
      setCustomerField,
      syncTableFromSearch,
    ],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
