import { Fragment, useMemo } from 'react'
import useFollowText from '../hooks/useFollowText'

function buildWordList(text) {
  return text.split(' ').reduce(
    (acc, word) => {
      const start = acc.totalLetters
      const letters = word.split('').map((char, offset) => ({
        char,
        idx: start + offset,
      }))
      return {
        words: [...acc.words, { word, letters }],
        totalLetters: start + letters.length,
      }
    },
    { words: [], totalLetters: 0 },
  )
}

/**
 * Hero display headline with per-letter cursor tilt.
 * To remove: replace <FollowTextHeadline ... /> with a plain <h1> in HeroSection.jsx
 * and delete this file + src/hooks/useFollowText.js.
 */
export default function FollowTextHeadline({ text, containerRef, className = '', style }) {
  const { words, totalLetters } = useMemo(() => buildWordList(text), [text])
  const { enabled, letterRefs } = useFollowText(containerRef, totalLetters)

  if (!enabled) {
    return (
      <h1 className={className} style={style}>
        {text}
      </h1>
    )
  }

  return (
    <h1 aria-label={text} className={className} style={style}>
      <span aria-hidden="true">
        {words.map((wordObj, wordIdx) => (
          <Fragment key={`${wordObj.word}-${wordIdx}`}>
            <span className="inline-block whitespace-nowrap">
              {wordObj.letters.map((item) => (
                <span
                  key={item.idx}
                  ref={(el) => {
                    letterRefs.current[item.idx] = el
                  }}
                  className="inline-block"
                >
                  {item.char}
                </span>
              ))}
            </span>
            {wordIdx < words.length - 1 ? ' ' : null}
          </Fragment>
        ))}
      </span>
    </h1>
  )
}
