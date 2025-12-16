"use client"

import { useEffect, useState } from "react"

export default function Timer({ endTime, onExpire }) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    expired: false,
  })

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime()
      const end = new Date(endTime).getTime()
      const difference = end - now

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, expired: true })
        onExpire()
        return
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
        expired: false,
      })
    }

    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 1000)
    return () => clearInterval(timer)
  }, [endTime, onExpire])

  return (
    <div className="bg-orange-900 border border-orange-700 rounded-lg p-6 mb-6">
      <p className="text-orange-200 text-sm mb-3">Time Remaining</p>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
        <div>
          <p className="text-2xl font-bold text-orange-300">{timeLeft.days}</p>
          <p className="text-xs text-orange-200">Days</p>
        </div>
        <div>
          <p className="text-2xl font-bold text-orange-300">{String(timeLeft.hours).padStart(2, "0")}</p>
          <p className="text-xs text-orange-200">Hours</p>
        </div>
        <div>
          <p className="text-2xl font-bold text-orange-300">{String(timeLeft.minutes).padStart(2, "0")}</p>
          <p className="text-xs text-orange-200">Minutes</p>
        </div>
        <div>
          <p className="text-2xl font-bold text-orange-300">{String(timeLeft.seconds).padStart(2, "0")}</p>
          <p className="text-xs text-orange-200">Seconds</p>
        </div>
      </div>
    </div>
  )
}
