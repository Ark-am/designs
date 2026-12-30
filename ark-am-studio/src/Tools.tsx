function ReactMark() {
  return (
    <svg viewBox="-12 -11 24 22">
      <circle r="2" />
      {[0, 60, 120].map((angle) => (
        <ellipse
          key={angle}
          rx="11"
          ry="4.2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          transform={'rotate(' + angle + ')'}
        />
      ))}
    </svg>
  )
}

export default function Tools() {
  return (
    <div className="toolband">
      <div className="wrap tools" aria-label="Tools we use">
        <p className="mono">Our tech stack</p>
        <div className="tech-list">
          <span className="react">
            <ReactMark />
            React
          </span>
          <span className="next" aria-label="Next.js">
            <svg viewBox="0 0 99 21">
              <path d="M1 20V1h2.7l14 18.9h-3.5L4 6v14H1zm14-19h3v14l-3-4zm8 0h15v3H23zm0 8h14v3H23zm0 8h15v3H23zM41 1h3.9L59 20h-4L41 1zm14 0h4l-6.4 8.5-2-2.6zM41 20h4l4.3-5.9-2-2.6zM61 1h17v3h-7v16h-3V4h-7z" />
              <text
                x="78"
                y="20"
                fontFamily="Arial,sans-serif"
                fontSize="12"
                letterSpacing="-.2"
                fontWeight="600"
              >
                .JS
              </text>
            </svg>
          </span>
          <span className="aws">
            aws
            <svg viewBox="0 0 68 15">
              <path d="M1 2Q29 17 60 4C62 3 63 4 61 6Q32 24 1 4Q-1 2 1 2M55 2Q61-1 67 1Q68 7 62 12Q61 13 62 10L64 4Q64 3 62 3L55 3Q53 3 55 2" />
            </svg>
          </span>
          <span className="node">
            node<span>.js</span>
            <svg viewBox="0 0 24 27">
              <path
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                d="M12 1 23 7.3v12.5L12 26 1 19.8V7.3Z"
              />
              <text x="4" y="18" fontFamily="Arial,sans-serif" fontSize="12" fontWeight="600">
                JS
              </text>
            </svg>
          </span>
          <span className="mongo">
            <svg viewBox="0 0 19 40">
              <path d="M9 0c1 4 9 10 9 19 0 7-3 11-8 15l-.2 5H8.6l-.2-5C-8 22 5 7 9 0" />
              <path d="m9.5 35-.3-23-1 19Z" fill="var(--paper)" />
            </svg>
            MongoDB
          </span>
          <span className="figma">
            <svg viewBox="0 0 24 36">
              <path d="M11.4 0H6a5.6 5.6 0 0 0 0 11.2h5.4ZM12.6 0H18a5.6 5.6 0 0 1 0 11.2h-5.4ZM11.4 12.3H6a5.6 5.6 0 0 0 0 11.2h5.4ZM11.4 24.6H6a5.6 5.6 0 1 0 5.4 5.6Z" />
              <circle cx="18.1" cy="17.9" r="5.6" />
            </svg>
            Figma
          </span>
        </div>
      </div>
    </div>
  )
}
