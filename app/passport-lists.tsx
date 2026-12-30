'use client'

import { useEffect, useRef, useState } from 'react'
import { recommended, wantToTry, type PassportEntry } from '../lib/places'
import { nearestCity } from '../lib/nearby-city'

const types = ['All', 'Food', 'Activity'] as const
function readType(params: URLSearchParams) {
  return types.find(option => option.toLowerCase() === params.get('type')?.toLowerCase()) ?? 'All'
}

const cities = [...new Set([...recommended, ...wantToTry].flatMap(place => place.city ? [place.city] : []))].sort()

function searchTerms(value: string) {
  return value.normalize('NFD').replace(/[\p{M}'’]/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
}

function PlaceList({ title, places }: { title: string; places: PassportEntry[] }) {
  return <section className="dining-list" aria-label={title}>
    <div className="list-heading">
      <h2>{title}</h2>
      <span className="list-count" aria-hidden="true">{places.length}</span>
    </div>
    {places.length === 0 ? <p className="list-empty">No matches in this list.</p> : <ul role="list">
      {places.map(place => {
        const detail = [place.location ?? place.city, place.category].filter(Boolean).join(' · ')
        const query = [place.name, place.address ?? place.location ?? place.city].filter(Boolean).join(', ')
        const map = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query)
        const isLookup = place.website && /^https:\/\/(?:www\.)?google\.com\/(?:maps|search)/.test(place.website)
        const { href, label, description } = place.menu
          ? { href: place.menu, label: 'Menu', description: 'Menu for ' + place.name }
          : place.website && !isLookup
            ? { href: place.website, label: 'Website', description: 'Website for ' + place.name }
            : place.yelp
              ? { href: place.yelp, label: 'Yelp', description: place.name + ' on Yelp' }
              : place.type === 'Food' || place.type === 'Activity' || place.address || place.website
                ? { href: place.website ?? map, label: 'Find details', description: 'Find details for ' + place.name }
                : { href: undefined, label: '', description: '' }
        return <li key={JSON.stringify([place.name, place.city, place.location, place.address])}>
          <div>
            <h3>{place.name}</h3>
            <p className="place-detail">
              <span className="place-type" data-type={place.type}>{place.type}</span>
              {detail && <span>{detail}</span>}
            </p>
            {place.order && <p className="place-order"><strong>Order</strong> {place.order}</p>}
            {place.note && <p className="place-order">{place.note}</p>}
          </div>
          {href && <a className="place-link" href={href} aria-label={description}>
            {label}
            <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M2 10 10 2M2.5 2H10v7.5" />
            </svg>
          </a>}
        </li>
      })}
    </ul>}
  </section>
}

export default function PassportLists() {
  const requestId = useRef(0)
  const [locating, setLocating] = useState(false)
  const [locationStatus, setLocationStatus] = useState('')
  const [query, setQuery] = useState('')
  const [hasFilterParams, setHasFilterParams] = useState(false)
  const [{ type, city }, setFilters] = useState<{ type: (typeof types)[number]; city: string }>({ type: 'All', city: '' })

  useEffect(() => {
    function restoreFilters() {
      const params = new URLSearchParams(window.location.search)
      setQuery(params.get('q') ?? '')
      const city = params.get('city') ?? ''
      requestId.current++
      setLocating(false)
      setLocationStatus('')
      setHasFilterParams(params.has('type') || params.has('city'))
      setFilters({type: readType(params), city: cities.includes(city) ? city : ''})
    }
    restoreFilters()
    window.addEventListener('popstate', restoreFilters)
    return () => {
      requestId.current++
      window.removeEventListener('popstate', restoreFilters)
    }
  }, [])

  function updateFilters(type: (typeof types)[number], city: string, clear = false) {
    const url = new URL(window.location.href)
    if (clear) {
      url.searchParams.delete('q')
      url.searchParams.delete('type')
      setQuery('')
    }
    else url.searchParams.set('type', type.toLowerCase())
    if (city) url.searchParams.set('city', city)
    else url.searchParams.delete('city')
    if (url.href !== window.location.href) window.history.pushState(null, '', url)
    setHasFilterParams(!clear)
    setFilters({ type, city })
  }

  function chooseCity(city: string, clear = false) {
    requestId.current++
    setLocating(false)
    setLocationStatus('')
    updateFilters(clear ? 'All' : type, city, clear)
  }

  function locate() {
    const id = ++requestId.current
    function unavailable() {
      if (id !== requestId.current) return
      setLocating(false)
      setLocationStatus('Location unavailable. You can still pick a city.')
    }

    if (!navigator.geolocation) {
      unavailable()
      return
    }
    setLocating(true)
    setLocationStatus('')
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      if (id !== requestId.current) return
      // Round to a roughly 5 km grid before matching to a listed city.
      const latitude = Math.round(coords.latitude * 20) / 20
      const longitude = Math.round(coords.longitude * 20) / 20
      const closest = nearestCity(latitude, longitude, cities)
      if (!closest) {
        unavailable()
        return
      }
      updateFilters(readType(new URLSearchParams(window.location.search)), closest)
      setLocating(false)
      setLocationStatus('Closest listed city to your approximate area: ' + closest + '.')
    }, unavailable, { enableHighAccuracy: false, timeout: 8000 })
  }

  function updateQuery(query: string) {
    const url = new URL(window.location.href)
    if (query.trim()) url.searchParams.set('q', query.trim())
    else url.searchParams.delete('q')
    if (url.href !== window.location.href) window.history.replaceState(null, '', url)
    setQuery(query)
  }

  const terms = searchTerms(query).split(' ').filter(Boolean)
  const matches = (place: PassportEntry) => {
    if (!((type === 'All' || place.type === type) && (!city || place.city === city))) return false
    const text = searchTerms([place.name, place.location, place.city, place.category, place.order, place.note, place.address].join(' '))
    return terms.every(term => text.includes(term))
  }
  const recommendations = recommended.filter(matches)
  const tryNext = wantToTry.filter(matches)
  return <>
    <label className="passport-search">
      <span>Search places</span>
      <input type="search" value={query} onChange={event => updateQuery(event.target.value)} placeholder="Dish, place, or neighborhood" />
    </label>
    <div className="passport-filters" role="group" aria-label="Filter places">
      <div className="type-filters" role="group" aria-label="Type">
        {types.map(option => <button
          key={option}
          type="button"
          aria-pressed={option === type}
          onClick={() => updateFilters(option, city)}
        >{option}</button>)}
      </div>
      <div className="city-filters">
        <label className="city-filter">
          <span>City</span>
          <span className="city-select">
            <select value={city} onChange={event => chooseCity(event.target.value)}>
              <option value="">All cities</option>
              {cities.map(option => <option key={option}>{option}</option>)}
            </select>
          </span>
        </label>
        <button className="clear-filters" type="button" disabled={locating} onClick={locate}>
          {locating ? 'Finding city…' : 'Near me'}
        </button>
        <button className="clear-filters" type="button" disabled={type === 'All' && !city && !query && !hasFilterParams} onClick={() => chooseCity('', true)}>Clear filters</button>
      </div>
    </div>
    <p className="filter-status" role="status">{locationStatus && locationStatus + ' '}{recommendations.length} recommended, {tryNext.length} want to try.</p>
    <div className="dining-lists">
      <PlaceList title="Recommended" places={recommendations} />
      <PlaceList title="Want to Try" places={tryNext} />
    </div>
  </>
}
