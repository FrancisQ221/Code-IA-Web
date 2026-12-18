import { useEffect, useRef, useState } from 'react'

const PAYPAL_SDK_URL =
  'https://www.paypal.com/sdk/js?client-id=BAAKWB15Qqb6hlZ1gRe3Rugv2espKEtPtwLv-aZbLT4laPiKiGtNkweVCaKCGnQRXphrt4-lFK3u3Gaq5E&components=hosted-buttons&disable-funding=venmo&currency=USD'

interface PayPalHostedButtonsApi {
  HostedButtons: (options: { hostedButtonId: string }) => {
    render: (selectorOrElement: string | HTMLElement) => Promise<void> | void
  }
}

declare global {
  interface Window {
    paypal?: PayPalHostedButtonsApi
  }
}

let sdkLoadPromise: Promise<PayPalHostedButtonsApi> | null = null

function loadPayPalSdk(): Promise<PayPalHostedButtonsApi> {
  if (window.paypal?.HostedButtons) {
    return Promise.resolve(window.paypal)
  }

  if (sdkLoadPromise) {
    return sdkLoadPromise
  }

  sdkLoadPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>('script[data-paypal-sdk="true"]')

    const finish = () => {
      if (window.paypal?.HostedButtons) {
        resolve(window.paypal)
      } else {
        sdkLoadPromise = null
        reject(new Error('PayPal SDK loaded without HostedButtons'))
      }
    }

    if (existing) {
      existing.addEventListener('load', finish, { once: true })
      existing.addEventListener(
        'error',
        () => {
          sdkLoadPromise = null
          reject(new Error('Failed to load PayPal SDK'))
        },
        { once: true },
      )
      return
    }

    const script = document.createElement('script')
    script.src = PAYPAL_SDK_URL
    script.async = true
    script.dataset.paypalSdk = 'true'
    script.addEventListener('load', finish, { once: true })
    script.addEventListener(
      'error',
      () => {
        sdkLoadPromise = null
        reject(new Error('Failed to load PayPal SDK'))
      },
      { once: true },
    )
    document.head.appendChild(script)
  })

  return sdkLoadPromise
}

interface PayPalHostedButtonProps {
  hostedButtonId: string
}

export function PayPalHostedButton({ hostedButtonId }: PayPalHostedButtonProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')

  useEffect(() => {
    let cancelled = false
    setStatus('loading')

    async function mountButton() {
      const container = containerRef.current
      if (!container) return

      try {
        const paypal = await loadPayPalSdk()
        if (cancelled || !containerRef.current) return
        containerRef.current.innerHTML = ''
        await paypal.HostedButtons({ hostedButtonId }).render(containerRef.current)
        if (!cancelled) setStatus('ready')
      } catch {
        if (!cancelled) setStatus('error')
      }
    }

    mountButton()

    return () => {
      cancelled = true
      if (containerRef.current) {
        containerRef.current.innerHTML = ''
      }
    }
  }, [hostedButtonId])

  return (
    <div className="w-full">
      {status === 'loading' && (
        <p className="py-2 text-center font-mono text-xs text-muted-foreground">
          Cargando botón de PayPal...
        </p>
      )}
      {status === 'error' && (
        <p className="py-2 text-center text-xs text-muted-foreground">
          No se pudo cargar PayPal. Verifica tu conexión o desactiva el bloqueador de anuncios.
        </p>
      )}
      <div
        id={`paypal-container-${hostedButtonId}`}
        ref={containerRef}
        className="min-h-[44px]"
      />
    </div>
  )
}
