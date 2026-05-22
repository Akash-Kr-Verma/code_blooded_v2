/** Stylized marks for wallet rows (original artwork, not vendor logos). */

export function MetaMaskLogo({ className }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden>
      <defs>
        <linearGradient id="mm-grad" x1="6" y1="8" x2="34" y2="34" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F6851B" />
          <stop offset="0.5" stopColor="#E2761B" />
          <stop offset="1" stopColor="#CD6116" />
        </linearGradient>
      </defs>
      <path
        fill="url(#mm-grad)"
        d="M20 4 36 14l-3 16-13 6-13-6-3-16 16-10Zm-9 14 9 12 9-12-4-2-5 8-5-8-4 2Z"
      />
      <path fill="#16162A" fillOpacity="0.35" d="M16 18h8l-4 7-4-7Z" />
    </svg>
  )
}

export function WalletConnectLogo({ className }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden>
      <defs>
        <linearGradient id="wc-grad" x1="4" y1="6" x2="38" y2="36" gradientUnits="userSpaceOnUse">
          <stop stopColor="#5CACFF" />
          <stop offset="1" stopColor="#0F5CFF" />
        </linearGradient>
      </defs>
      <circle cx="20" cy="20" r="17" fill="url(#wc-grad)" />
      <path
        fill="white"
        d="M12 17c2.5-2.8 7.5-2.8 10 0l-1.2 1.4c-1.7-1.9-4.9-1.9-6.6 0L12 17Zm16 0-1.2 1.4c-1.7-1.9-4.9-1.9-6.6 0L19 17c2.5-2.8 7.5-2.8 10 0Z"
      />
      <path fill="white" fillOpacity="0.85" d="M14 22h12l-6 7-6-7Z" />
    </svg>
  )
}

export function CoinbaseWalletLogo({ className }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden>
      <circle cx="20" cy="20" r="17" fill="#0052FF" />
      <path
        fill="white"
        d="M20 11a9 9 0 1 1 0 18 9 9 0 0 1 0-18Zm0 3.2a5.8 5.8 0 1 0 0 11.6 5.8 5.8 0 0 0 0-11.6Z"
      />
    </svg>
  )
}
