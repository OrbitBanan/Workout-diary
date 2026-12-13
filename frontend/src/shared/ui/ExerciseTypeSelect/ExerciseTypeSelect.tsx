import { useState } from 'react'

import type { ExerciseType } from '../../types/workout'

type ExerciseTypeSelectProps = {
    value: ExerciseType
    onChange: (value: ExerciseType) => void
}

const options: { value: ExerciseType; label: string }[] = [
    { value: 'REPS', label: 'Повторения' },
    { value: 'TIME', label: 'Время' },
]

export default function ExerciseTypeSelect({
    value,
    onChange,
}: ExerciseTypeSelectProps) {
    const [isOpen, setIsOpen] = useState(false)

    const selectedOption = options.find(
        (option) => option.value === value,
    )

    return (
        <div
          className="relative"
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsOpen(false)
            }
          }}
        >
          <button
            type="button"
            aria-haspopup="listbox"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((current) => !current)}
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                setIsOpen(false)
              }
            }}
            className={`flex w-full items-center justify-between rounded-lg border bg-white px-3 py-2 text-left text-slate-900 outline-none transition ${
              isOpen
                ? 'border-blue-500'
                : 'border-slate-300'
            }`}
          >
            <span>{selectedOption?.label}</span>

            <svg
              className={`h-4 w-4 transition-transform duration-200 ${
                isOpen ? 'rotate-180' : ''
              }`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>

          {isOpen && (
            <div
              role="listbox"
              className="absolute left-0 top-full z-20 mt-1 w-full overflow-hidden rounded-lg border border-slate-300 bg-white shadow-lg"
            >
              {options.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  role="option"
                  aria-selected={value === option.value}
                  onClick={() => {
                    onChange(option.value)
                    setIsOpen(false)
                  }}
                  className={`w-full px-3 py-2 text-left text-sm transition ${
                    value === option.value
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}
        </div>        
    )
}