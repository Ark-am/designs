import { memo, useId, useMemo } from 'react'
import { CodeXml, Command, CornerDownLeft, Braces } from 'lucide-react'

function Keycap({ num }: { num: number }) {
  const id = useId()
  const Icon = [Command, CodeXml, Braces, CornerDownLeft][num]
  const dark = num === 2 || num === 3
  return (
    <div className={'key key-' + num}>
      <svg viewBox="0 0 120 114" fill="none">
        <defs>
          <linearGradient id={id + 'top'} x1=".2" y1="0" x2=".9" y2=".9">
            <stop stopColor={dark ? '#575866' : '#fffffd'} />
            <stop offset="1" stopColor={dark ? '#171622' : '#efe9dc'} />
          </linearGradient>
          <linearGradient id={id + 'side'} x1="0" y1=".7" x2=".93" y2=".47">
            <stop stopColor={dark ? '#282636' : '#b5b0ad'} />
            <stop offset=".52" stopColor={dark ? '#151422' : '#d4cfc3'} />
            <stop offset=".76" stopColor={dark ? '#232133' : '#f1eade'} />
            <stop offset=".92" stopColor={dark ? '#070712' : '#9b928e'} />
          </linearGradient>
        </defs>
        <path
          d="M13 13Q14 4 25 3L86 3Q96 3 100 14L115 77Q119 100 103 105L28 111Q8 112 5 94Z"
          fill={'url(#' + id + 'side)'}
        />
        <path
          d="M13 14Q14 3 25 3H86Q99 3 99 16L98 67Q97 81 84 82L22 85Q9 85 9 71Z"
          fill={'url(#' + id + 'top)'}
          stroke={dark ? '#6a6b76' : '#fff'}
          strokeWidth="2"
        />
        <Icon x="27" y="17" width="54" height="54" color={dark ? '#faf3e6' : '#1a1823'} strokeWidth="2.45" />
      </svg>
    </div>
  )
}

function Pixels() {
  const particles = useMemo(() => {
    // A repeatable scatter so the initial composition stays the same on reload.
    let seed = 738
    const rand = () => (seed = Math.imul(48271, seed) >>> 0) / 4294967296
    return Array.from({ length: 195 }, (_, i) => {
      const t = rand()
      const size = 1.8 + Math.pow(rand(), 4) * 9
      const x = 28 + t * 762
      const y = 311 - t * 207 + (rand() - 0.5) * (80 + 117 * t) + Math.sin(t * 6) * 21
      return (
        <rect
          key={i}
          x={x}
          y={y}
          width={size}
          height={size}
          rx={size * 0.18}
          fill={['#17172e', 'var(--accent)', '#fffdf8', '#303048', 'var(--accent)'][i % 5]}
          transform={'rotate(' + rand() * 90 + ' ' + x + ' ' + y + ')'}
        />
      )
    })
  }, [])
  return (
    <svg className="pixels" viewBox="0 0 800 430" preserveAspectRatio="none">
      {particles}
    </svg>
  )
}

function Ribbons() {
  return (
    <svg className="ribbons" viewBox="0 0 1440 900" preserveAspectRatio="none">
      <defs>
        <linearGradient id="glass" x1="0" y1=".48" x2=".6" y2="1">
          <stop stopColor="var(--light)" />
          <stop offset=".21" stopColor="var(--mid)" />
          <stop offset=".55" stopColor="var(--light)" />
          <stop offset=".78" stopColor="var(--pale)" />
          <stop offset="1" stopColor="var(--light)" />
        </linearGradient>
        <linearGradient id="edge" x1="0" y1=".67" x2=".95" y2=".88">
          <stop stopColor="var(--mid)" />
          <stop offset=".44" stopColor="var(--deep)" />
          <stop offset="1" stopColor="var(--accent)" />
        </linearGradient>
        <linearGradient id="floor" x1=".5" y1=".3" x2=".6" y2="1">
          <stop stopColor="var(--light)" />
          <stop offset="1" stopColor="var(--pale)" />
        </linearGradient>
        <linearGradient id="curl" x1=".1" y1="0" x2=".55" y2=".92">
          <stop stopColor="var(--mid)" />
          <stop offset=".46" stopColor="var(--deep)" />
          <stop offset="1" stopColor="var(--deep)" />
        </linearGradient>
      </defs>
      <path d="M335 1063Q764 771 1263 685L1579 521V1000Z" fill="url(#floor)" />
      <path
        className="band band-far"
        d="M851 1046C924 730 1119 719 1597 860V1063Z"
        fill="url(#floor)"
        opacity=".57"
      />
      <path
        className="band band-right"
        d="M1579 59C1259 75 1116 342 1185 692Q1480 723 1699 506Z"
        fill="url(#edge)"
      />
      <path
        className="band band-main"
        d="M904 -131C710 358 535 814 259 927L571 969C824 881 1107 266 1273 -136Z"
        fill="url(#glass)"
      />
      <path className="band band-near" d="M-174 705C35 521 484 857 789 1020L-179 1004Z" fill="url(#curl)" />
    </svg>
  )
}

function Streams() {
  return (
    <svg className="streams" viewBox="0 0 1440 900" preserveAspectRatio="none">
      <defs>
        <linearGradient id="stream" x1="0" y1=".2" x2="1" y2=".91">
          {['var(--mid)', 'var(--pale)', 'var(--light)', 'var(--pale)', 'var(--mid)', 'var(--light)'].map(
            (color, i) => (
              <stop key={i} offset={i * 0.2} stopColor={color} />
            ),
          )}
        </linearGradient>
        <linearGradient id="cross" x1=".35" y1=".1" x2=".48" y2=".9">
          <stop stopColor="var(--mid)" />
          <stop offset=".52" stopColor="var(--pale)" />
          <stop offset="1" stopColor="var(--mid)" />
        </linearGradient>
      </defs>
      <path d="M223 -110Q568 690 1670 -13L1670 -340Q559 347 354 -125Z" fill="url(#cross)" opacity=".55" />
      <path d="M-35 1030Q785 225 879 -208H1187Q1028 404 328 1057Z" fill="url(#stream)" />
      <path d="M-120 860Q912 750 1618 440L1685 560Q819 904 -129 971Z" fill="url(#cross)" />
      <path
        className="last-band"
        d="M-180 650 C407 464 354 776 925 649 S1400 675 1675 539 L1646 732 C1347 793 1283 756 876 818 S319 683 -184 854Z"
        fill="url(#stream)"
      />
    </svg>
  )
}

const Backdrop = memo(function Backdrop({ lite }: { lite: boolean }) {
  return (
    <div className="backdrop" aria-hidden="true">
      <div className="base-wash" />
      <Ribbons />
      <Streams />
      <Twists />
      <div className="stage-floor" />
      <div className="pedestal" />
      <div className="flecks">
        {!lite && <Pixels />}
        <Keycap num={0} />
        <Keycap num={1} />
      </div>
      {!lite && (
        <div className="near">
          <Keycap num={2} />
          <Keycap num={3} />
        </div>
      )}
    </div>
  )
})
export default Backdrop

function Twists() {
  return (
    <div className="twists">
      <svg viewBox="0 0 1440 900" preserveAspectRatio="none">
        <defs>
          {['var(--accent)', 'var(--secondary)'].map((tone, i) => (
            <linearGradient key={tone} id={'satin' + i} x1=".12" y1=".1" x2={i ? '.37' : '.62'} y2=".9">
              {[25, 3, 32, 46, 9, 24, 65, 30, 15, 36].map((lightness, j) => (
                <stop
                  key={j}
                  offset={j / 9}
                  stopColor={'color-mix(in srgb,' + tone + ', white ' + lightness + '%)'}
                />
              ))}
            </linearGradient>
          ))}
        </defs>
        <path d="M1300 1092C1341 555 416 673 868 -132" fill="none" stroke="url(#satin0)" strokeWidth="233" />
        <path
          d="M647 1010C772 717 1003 714 1220 455S1475 274 1640 86"
          fill="none"
          stroke="url(#satin1)"
          strokeWidth="184"
        />
      </svg>
      <Keycap num={0} />
      <Keycap num={1} />
      <Keycap num={2} />
      <Keycap num={3} />
    </div>
  )
}
