import React, { useState } from 'react';
import InterestChip from '../components/InterestChip';
import AuthButton from '../components/AuthButton';

// Mock location database for smart autocomplete simulation
const LOCATION_SUGGESTIONS = [
  'San Francisco, CA',
  'London, UK',
  'New York, NY',
  'Bangalore, India',
  'Sydney, Australia',
  'Berlin, Germany',
  'Tokyo, Japan',
  'Toronto, Canada',
  'Paris, France',
  'Singapore'
];

/**
 * Screen 4 - Personalization Screen.
 * Collects interests, goals, and optional location using selectable chips and suggestion drop-downs.
 */
export default function ScreenPersonalization({ initialData, onNext, onBack }) {
  const [selectedInterests, setSelectedInterests] = useState(initialData?.interests || []);
  const [selectedGoals, setSelectedGoals] = useState(initialData?.goals || []);
  const [locationInput, setLocationInput] = useState(initialData?.location || '');
  const [filteredLocations, setFilteredLocations] = useState([]);
  const [showLocations, setShowLocations] = useState(false);

  const interestsList = [
    { label: 'Technology', icon: '💻' },
    { label: 'Design', icon: '🎨' },
    { label: 'Finance', icon: '📈' },
    { label: 'Fitness', icon: '🏃' },
    { label: 'Music', icon: '🎵' },
    { label: 'Travel', icon: '✈️' },
    { label: 'AI', icon: '🤖' },
    { label: 'Crypto', icon: '🪙' }
  ];

  const goalsList = [
    { label: 'Grow Wealth', icon: '💰' },
    { label: 'Boost Productivity', icon: '⚡' },
    { label: 'Stay Healthy', icon: '🥗' },
    { label: 'Learn Skills', icon: '🧠' }
  ];

  const toggleInterest = (interest) => {
    if (selectedInterests.includes(interest)) {
      setSelectedInterests(selectedInterests.filter(i => i !== interest));
    } else {
      setSelectedInterests([...selectedInterests, interest]);
    }
  };

  const toggleGoal = (goal) => {
    if (selectedGoals.includes(goal)) {
      setSelectedGoals(selectedGoals.filter(g => g !== goal));
    } else {
      setSelectedGoals([...selectedGoals, goal]);
    }
  };

  // Location input autocompleter
  const handleLocationChange = (val) => {
    setLocationInput(val);
    if (val.trim().length > 1) {
      const filtered = LOCATION_SUGGESTIONS.filter(loc =>
        loc.toLowerCase().includes(val.toLowerCase())
      );
      setFilteredLocations(filtered);
      setShowLocations(true);
    } else {
      setFilteredLocations([]);
      setShowLocations(false);
    }
  };

  const selectLocation = (loc) => {
    setLocationInput(loc);
    setShowLocations(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onNext({
      interests: selectedInterests,
      goals: selectedGoals,
      location: locationInput
    });
  };

  const canContinue = selectedInterests.length > 0 || selectedGoals.length > 0;

  return (
    <div className="screen-wrapper">
      {/* Top Action Bar */}
      <div className="top-action-bar">
        <button type="button" className="back-btn" onClick={onBack} aria-label="Go back">
          <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
        </button>
      </div>

      <div className="screen-header">
        <h2 className="screen-title">Personalize your feed</h2>
        <p className="screen-subtitle">Select what you want to focus on. We'll tailor your experience.</p>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', flex: 1, gap: '20px' }}>
        {/* Interests Section */}
        <div>
          <label className="input-label" style={{ marginBottom: '10px', display: 'block' }}>Interests</label>
          <div className="chips-grid">
            {interestsList.map((item) => (
              <InterestChip
                key={item.label}
                label={item.label}
                icon={item.icon}
                selected={selectedInterests.includes(item.label)}
                onClick={() => toggleInterest(item.label)}
              />
            ))}
          </div>
        </div>

        {/* Goals Section */}
        <div>
          <label className="input-label" style={{ marginBottom: '10px', display: 'block' }}>Primary Goals</label>
          <div className="chips-grid">
            {goalsList.map((item) => (
              <InterestChip
                key={item.label}
                label={item.label}
                icon={item.icon}
                selected={selectedGoals.includes(item.label)}
                onClick={() => toggleGoal(item.label)}
              />
            ))}
          </div>
        </div>

        {/* Location selector (Optional) */}
        <div className="input-container" style={{ marginTop: '4px' }}>
          <label className="input-label" htmlFor="location">Your Location <span style={{ textTransform: 'none', fontWeight: 'normal', color: 'var(--text-muted)' }}>(Optional)</span></label>
          <div className="input-wrapper">
            <input
              id="location"
              type="text"
              className="input-field"
              placeholder="Search city e.g. London"
              value={locationInput}
              onChange={(e) => handleLocationChange(e.target.value)}
              onFocus={() => {
                if (locationInput.trim().length > 1) setShowLocations(true);
              }}
              onBlur={() => {
                // Delay so option click registers before dropdown closes
                setTimeout(() => setShowLocations(false), 200);
              }}
              autoComplete="off"
            />
            <span className="input-icon-btn" style={{ pointerEvents: 'none' }}>
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </span>
            
            {showLocations && filteredLocations.length > 0 && (
              <ul className="suggestion-list" role="listbox">
                {filteredLocations.map((loc) => (
                  <li
                    key={loc}
                    className="suggestion-item"
                    onClick={() => selectLocation(loc)}
                    role="option"
                    aria-selected="false"
                  >
                    {loc}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Next button */}
        <div style={{ marginTop: 'auto', paddingTop: '16px' }}>
          <AuthButton type="submit" disabled={!canContinue}>
            Find matches
            <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </AuthButton>
        </div>
      </form>
    </div>
  );
}
