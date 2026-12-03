
import React, { useState, useRef, useEffect } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLocationDot, faChevronDown } from '@fortawesome/free-solid-svg-icons'

const locations = [
    'Rajpur Road',
    'Raipur',
    'Sudhowala',
    'Kishanpur',
    'Jakhan',
    'Khurbura',
    'Indira Nagar',
    'Malsi',
    'Shubhash Nagar',
    'Nehru Gram',
    'Bhagwant Pur',
    'Nanda Ki Chauki',
    'Dalanwala',
    'Aamwala'
]

const Dropdown = ({
    width="w-64",
    hover=''
}) => {
    const [isOpen, setIsOpen] = useState(false)
    const [search, setSearch] = useState('')
    const dropdownRef = useRef(null)

    const filteredLocations = locations.filter((location) =>
        location.toLowerCase().includes(search.toLowerCase())
    )

    const handleSelect = (location) => {
        setSearch(location)
        setIsOpen(false)
    }

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(e.target)
            ) {
                setIsOpen(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)

        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [])

    return (
        <div ref={dropdownRef} className={`relative ${width}`}>
            <div className={`flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-sm focus-within:border-orange-500 ${hover}`}>

                <FontAwesomeIcon
                    icon={faLocationDot}
                    className="text-lg text-orange-500"
                />

                <input
                    type="text"
                    value={search}
                    placeholder="Select your location"
                    onFocus={() => setIsOpen(true)}
                    onChange={(e) => {
                        setSearch(e.target.value)
                        setIsOpen(true)
                    }}
                    className="w-full bg-transparent text-sm text-gray-700 outline-none"
                />

                <button
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    className="text-gray-500"
                >
                    <FontAwesomeIcon
                        icon={faChevronDown}
                        className={`transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                        }`}
                    />
                </button>
            </div>

            {isOpen && (
                <ul className="absolute left-0 top-full z-50 mt-2 max-h-60 w-full overflow-y-auto rounded-xl border border-gray-100 bg-white py-2 shadow-lg">

                    {filteredLocations.length > 0 ? (
                        filteredLocations.map((location) => (
                            <li
                                key={location}
                                onClick={() => handleSelect(location)}
                                className="cursor-pointer px-4 py-2.5 text-sm text-gray-700 transition hover:bg-orange-50 hover:text-orange-600"
                            >
                                {location}
                            </li>
                        ))
                    ) : (
                        <li className="px-4 py-3 text-center text-sm text-gray-400">
                            No locations found
                        </li>
                    )}

                </ul>
            )}
        </div>
    )
}

export default Dropdown
