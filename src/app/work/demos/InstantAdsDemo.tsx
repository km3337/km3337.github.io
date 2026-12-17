'use client'

import React, { useState } from 'react'
import 'xp.css/dist/XP.css'
import styles from './InstantAdsDemo.module.css'
// Same title bar and window frame as the portfolio cards.
import cardStyles from '../../components/XpCard/XpCard.module.css'

// Rough recreation of the Instant Ads modal for the case study: an image on
// the left, suggested budget and duration, and a saved-card picker. It's a
// mockup only: generic styling, no real payment fields, nothing is sent.

const BUDGETS = [25, 50, 100]
const DURATIONS = [3, 7, 14]
const SUGGESTED_BUDGET = 50
const SUGGESTED_DURATION = 7
const CARDS = [
    { id: 'visa', brand: 'Visa', last4: '4242', exp: '08/28' },
    { id: 'mc', brand: 'Mastercard', last4: '4444', exp: '11/27' },
]

// Made-up estimate so the summary reacts to the fields; not real ad data.
const estimateReach = (budget: number, days: number) => {
    const round = (n: number) => (Math.round(n / 100) * 100).toLocaleString('en-US')
    const low = budget * 38 + days * 60
    return `${round(low)}–${round(low * 1.3)}`
}

const HappyOrganizer = () => (
    <svg viewBox="0 0 200 260" preserveAspectRatio="xMidYMax meet" className={styles.illustration} role="img" aria-label="Illustration of a happy event organizer">
        <rect width="200" height="260" fill="#ffd9c7" />
        <circle cx="40" cy="40" r="6" fill="#f05537" />
        <rect x="150" y="30" width="10" height="10" fill="#3659e3" transform="rotate(20 155 35)" />
        <circle cx="168" cy="90" r="5" fill="#ffc107" />
        <rect x="24" y="100" width="8" height="8" fill="#ffc107" transform="rotate(-15 28 104)" />
        <circle cx="30" cy="170" r="4" fill="#3659e3" />
        <rect x="160" y="150" width="9" height="9" fill="#f05537" transform="rotate(30 164 154)" />
        {/* body */}
        <path d="M40 260 C40 200 70 180 100 180 C130 180 160 200 160 260 Z" fill="#3659e3" />
        {/* raised arms */}
        <path d="M58 210 L30 130" stroke="#3659e3" strokeWidth="18" strokeLinecap="round" />
        <path d="M142 210 L170 130" stroke="#3659e3" strokeWidth="18" strokeLinecap="round" />
        <circle cx="30" cy="126" r="11" fill="#a86b4c" />
        <circle cx="170" cy="126" r="11" fill="#a86b4c" />
        {/* head */}
        <circle cx="100" cy="130" r="42" fill="#a86b4c" />
        <path d="M58 124 C58 88 142 88 142 124 C134 104 66 104 58 124 Z" fill="#2b1a12" />
        <circle cx="86" cy="128" r="4" fill="#2b1a12" />
        <circle cx="114" cy="128" r="4" fill="#2b1a12" />
        <path d="M82 145 Q100 165 118 145 Z" fill="#fff" stroke="#2b1a12" strokeWidth="3" strokeLinejoin="round" />
    </svg>
)

export const InstantAdsDemo = () => {
    const [budget, setBudget] = useState(SUGGESTED_BUDGET)
    const [duration, setDuration] = useState(SUGGESTED_DURATION)
    const [card, setCard] = useState(CARDS[0].id)
    const [launched, setLaunched] = useState(false)

    const reset = () => {
        setBudget(SUGGESTED_BUDGET)
        setDuration(SUGGESTED_DURATION)
        setCard(CARDS[0].id)
        setLaunched(false)
    }

    const chosenCard = CARDS.find((c) => c.id === card)!

    return (
        <div className={`window ${cardStyles.windowCustom} ${styles.window}`}>
            <div className={`title-bar ${cardStyles.titleBarCustom}`}>
                <div className="title-bar-text">InstantAds.exe</div>
                <div className="title-bar-controls">
                    <button type="button" aria-label="Minimize" />
                    <button type="button" aria-label="Maximize" />
                    <button type="button" aria-label="Close" />
                </div>
            </div>
            <div className={`window-body ${styles.body}`}>
                {/* Dimmed organizer page behind the modal */}
                <div className={styles.backdrop} aria-hidden="true">
                    <div className={styles.fakeNav} />
                    <div className={styles.fakeRow} />
                    <div className={styles.fakeRow} style={{ width: '60%' }} />
                    <div className={styles.fakeRow} style={{ width: '80%' }} />
                </div>

                <div className={styles.modal} role="dialog" aria-label="Promote your event (mockup)">
                    <div className={styles.imagePanel}>
                        <HappyOrganizer />
                    </div>

                    <div className={styles.formPanel}>
                        {launched ? (
                            <div className={styles.success}>
                                <div className={styles.check} aria-hidden="true">✓</div>
                                <h3>Your ad is live</h3>
                                <p>
                                    ${budget} over {duration} days, charged to {chosenCard.brand} •••• {chosenCard.last4}.
                                </p>
                                <button type="button" className={styles.secondary} onClick={reset}>Start over</button>
                            </div>
                        ) : (
                            <form
                                className={styles.form}
                                onSubmit={(e) => {
                                    e.preventDefault()
                                    setLaunched(true)
                                }}
                            >
                                <header>
                                    <h3>Promote your event</h3>
                                    <p className={styles.eventName}>Rooftop Jazz Night · Sat, Jun 14</p>
                                </header>

                                <fieldset className={styles.group}>
                                    <legend>Budget</legend>
                                    <div className={styles.chips}>
                                        {BUDGETS.map((amount) => (
                                            <label key={amount} className={`${styles.chip} ${budget === amount ? styles.chipOn : ''}`}>
                                                <input type="radio" name="budget" checked={budget === amount} onChange={() => setBudget(amount)} />
                                                ${amount}
                                                {amount === SUGGESTED_BUDGET && <span className={styles.badge}>Suggested</span>}
                                            </label>
                                        ))}
                                    </div>
                                    <p className={styles.hint}>Based on what you&apos;ve spent on past ads.</p>
                                </fieldset>

                                <fieldset className={styles.group}>
                                    <legend>Duration</legend>
                                    <div className={styles.chips}>
                                        {DURATIONS.map((days) => (
                                            <label key={days} className={`${styles.chip} ${duration === days ? styles.chipOn : ''}`}>
                                                <input type="radio" name="duration" checked={duration === days} onChange={() => setDuration(days)} />
                                                {days} days
                                                {days === SUGGESTED_DURATION && <span className={styles.badge}>Suggested</span>}
                                            </label>
                                        ))}
                                    </div>
                                </fieldset>

                                <fieldset className={styles.group}>
                                    <legend>Payment</legend>
                                    <div className={styles.cards}>
                                        {CARDS.map((c) => (
                                            <label key={c.id} className={`${styles.cardRow} ${card === c.id ? styles.cardOn : ''}`}>
                                                <input type="radio" name="card" checked={card === c.id} onChange={() => setCard(c.id)} />
                                                <span className={styles.brand}>{c.brand}</span>
                                                <span>•••• {c.last4}</span>
                                                <span className={styles.exp}>{c.exp}</span>
                                            </label>
                                        ))}
                                        <span className={styles.addCard} title="Not part of the mockup">+ Add a new card</span>
                                    </div>
                                </fieldset>

                                <p className={styles.summary}>
                                    Est. {estimateReach(budget, duration)} people reached · ${budget} total
                                </p>

                                <div className={styles.footer}>
                                    <span className={styles.link}>Edit in full ad creator</span>
                                    <button type="submit" className={styles.primary}>Launch ad · ${budget}</button>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </div>
            <div className="status-bar">
                <p className="status-bar-field">{launched ? 'Launched' : 'Ready'}</p>
                <p className="status-bar-field">Mockup: no real payment</p>
            </div>
        </div>
    )
}
