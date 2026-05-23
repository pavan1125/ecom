import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useShop } from '../context/ShopContext'

const UPI_APPS = [
  { id: 'gpay', name: 'Google Pay', color: 'bg-blue-50 border-blue-200' },
  { id: 'phonepe', name: 'PhonePe', color: 'bg-purple-50 border-purple-200' },
  { id: 'paytm', name: 'Paytm', color: 'bg-sky-50 border-sky-200' },
]

export default function PaymentModal() {
  const {
    showPaymentModal,
    pendingOrder,
    finalizePayment,
    closePaymentModal,
    formatPrice,
    settings,
  } = useShop()
  const navigate = useNavigate()

  const [step, setStep] = useState('method')
  const [method, setMethod] = useState('upi')
  const [selectedUpi, setSelectedUpi] = useState('gpay')
  const [completedOrder, setCompletedOrder] = useState(null)

  useEffect(() => {
    if (showPaymentModal) {
      setStep('method')
      setMethod('upi')
      setSelectedUpi('gpay')
      setCompletedOrder(null)
    }
  }, [showPaymentModal, pendingOrder?.id])

  if (!showPaymentModal || !pendingOrder) return null

  const handlePayNow = () => {
    setStep('processing')
    const paymentMeta = {
      method: method === 'upi' ? UPI_APPS.find((a) => a.id === selectedUpi)?.name : 'Card',
      transactionId: `TXN${Date.now().toString().slice(-10)}`,
    }

    setTimeout(() => {
      const order = finalizePayment(true, paymentMeta)
      setCompletedOrder(order)
      setStep('success')
    }, 2800)
  }

  const handlePaymentFailed = () => {
    setStep('processing')
    setTimeout(() => {
      finalizePayment(false)
      setStep('failed')
    }, 2000)
  }

  const handleViewOrders = () => {
    closePaymentModal()
    navigate('/orders')
  }

  const handleContinueShopping = () => {
    closePaymentModal()
    navigate('/shop')
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 p-0 sm:p-4">
      <div className="w-full max-w-md rounded-t-2xl sm:rounded-2xl bg-white shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto overscroll-contain">
        {step === 'method' && (
          <>
            <div className="bg-[#072654] px-5 py-4 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center">
                    <span className="text-[#072654] font-bold text-sm">RZP</span>
                  </div>
                  <div>
                    <p className="text-xs text-white/70">Secured by Razorpay</p>
                    <h2 className="text-base font-semibold">{settings.storeName}</h2>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={closePaymentModal}
                  className="rounded-full w-8 h-8 flex items-center justify-center hover:bg-white/10 text-xl"
                  aria-label="Close"
                >
                  ×
                </button>
              </div>
            </div>

            <div className="px-5 py-4 bg-slate-50 border-b border-slate-200">
              <p className="text-xs text-slate-500 uppercase tracking-wide">Amount payable</p>
              <p className="text-3xl font-bold text-slate-900 mt-0.5">
                {formatPrice(pendingOrder.total)}
              </p>
              <p className="text-xs text-slate-400 mt-1">
                Order ID: {pendingOrder.id}
              </p>
            </div>

            <div className="px-5 py-4">
              <div className="flex rounded-lg border border-slate-200 p-1 mb-4">
                <button
                  type="button"
                  onClick={() => setMethod('upi')}
                  className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${
                    method === 'upi' ? 'bg-[#072654] text-white' : 'text-slate-600'
                  }`}
                >
                  UPI
                </button>
                <button
                  type="button"
                  onClick={() => setMethod('card')}
                  className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${
                    method === 'card' ? 'bg-[#072654] text-white' : 'text-slate-600'
                  }`}
                >
                  Card
                </button>
              </div>

              {method === 'upi' ? (
                <>
                  <p className="text-sm font-medium text-slate-700 mb-3">Choose UPI app</p>
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    {UPI_APPS.map((app) => (
                      <button
                        key={app.id}
                        type="button"
                        onClick={() => setSelectedUpi(app.id)}
                        className={`flex flex-col items-center gap-2 rounded-xl border-2 p-3 transition-all ${
                          selectedUpi === app.id
                            ? 'border-[#072654] ring-2 ring-[#072654]/20 ' + app.color
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <span className="w-11 h-11 rounded-full bg-white shadow flex items-center justify-center text-lg font-bold text-slate-700">
                          {app.name[0]}
                        </span>
                        <span className="text-xs font-semibold text-slate-700">{app.name}</span>
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-slate-400 text-center">
                    You will be redirected to your UPI app to approve the payment
                  </p>
                </>
              ) : (
                <div className="space-y-3 mb-4">
                  <input
                    type="text"
                    readOnly
                    value="4111 1111 1111 1111"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm bg-slate-50"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      readOnly
                      value="12/28"
                      className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm bg-slate-50"
                    />
                    <input
                      type="text"
                      readOnly
                      value="•••"
                      className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm bg-slate-50"
                    />
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={handlePayNow}
                className="w-full mt-4 rounded-xl bg-[#072654] hover:bg-[#0a3478] text-white py-3.5 text-sm font-bold transition-colors"
              >
                Pay {formatPrice(pendingOrder.total)}
              </button>
              <button
                type="button"
                onClick={handlePaymentFailed}
                className="w-full mt-2 text-xs text-slate-400 hover:text-red-500 py-1"
              >
                Simulate payment failure (demo)
              </button>
            </div>
          </>
        )}

        {step === 'processing' && (
          <div className="px-8 py-16 text-center">
            <div className="relative w-16 h-16 mx-auto mb-6">
              <div className="absolute inset-0 rounded-full border-4 border-slate-200" />
              <div className="absolute inset-0 rounded-full border-4 border-[#072654] border-t-transparent animate-spin" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900">Processing payment…</h3>
            <p className="text-sm text-slate-500 mt-2">
              Please wait while we confirm your transaction
            </p>
            <p className="text-2xl font-bold text-slate-900 mt-4">
              {formatPrice(pendingOrder.total)}
            </p>
            <div className="mt-6 flex justify-center gap-1">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="w-2 h-2 rounded-full bg-[#072654] animate-pulse"
                  style={{ animationDelay: `${i * 200}ms` }}
                />
              ))}
            </div>
          </div>
        )}

        {step === 'success' && completedOrder && (
          <div className="px-6 py-10 text-center">
            <div className="w-20 h-20 mx-auto mb-5 rounded-full bg-emerald-100 flex items-center justify-center">
              <svg className="w-10 h-10 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-900">Payment Successful!</h3>
            <p className="text-sm text-slate-500 mt-2">
              Your order has been placed and confirmed.
            </p>

            <div className="mt-6 rounded-xl bg-slate-50 border border-slate-200 p-4 text-left text-sm space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500">Order ID</span>
                <span className="font-mono font-medium text-slate-800">{completedOrder.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Amount paid</span>
                <span className="font-bold text-emerald-600">{formatPrice(completedOrder.total)}</span>
              </div>
              {completedOrder.paymentMethod && (
                <div className="flex justify-between">
                  <span className="text-slate-500">Paid via</span>
                  <span className="font-medium text-slate-800">{completedOrder.paymentMethod}</span>
                </div>
              )}
              {completedOrder.transactionId && (
                <div className="flex justify-between">
                  <span className="text-slate-500">Transaction ID</span>
                  <span className="font-mono text-xs text-slate-700">{completedOrder.transactionId}</span>
                </div>
              )}
              <div className="flex justify-between pt-2 border-t border-slate-200">
                <span className="text-slate-500">Status</span>
                <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  Paid
                </span>
              </div>
            </div>

            <div className="mt-6 space-y-2">
              <button
                type="button"
                onClick={handleViewOrders}
                className="w-full rounded-xl btn-primary py-3 text-sm font-semibold"
              >
                View My Orders
              </button>
              <button
                type="button"
                onClick={handleContinueShopping}
                className="w-full rounded-xl border border-slate-200 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}

        {step === 'failed' && (
          <div className="px-6 py-10 text-center">
            <div className="w-20 h-20 mx-auto mb-5 rounded-full bg-red-100 flex items-center justify-center">
              <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-900">Payment Failed</h3>
            <p className="text-sm text-slate-500 mt-2">
              Your bank declined the transaction. No amount was deducted.
            </p>
            <div className="mt-6 space-y-2">
              <button
                type="button"
                onClick={() => setStep('method')}
                className="w-full rounded-xl btn-primary py-3 text-sm font-semibold"
              >
                Try Again
              </button>
              <button
                type="button"
                onClick={closePaymentModal}
                className="w-full rounded-xl border border-slate-200 py-3 text-sm font-medium text-slate-700"
              >
                Back to Cart
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
