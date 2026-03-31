import { ImageResponse } from '@vercel/og';

export const config = {
  runtime: 'edge',
};

export default function handler() {
  // ====== UPRAV SI ======
  const birth = new Date('1989-01-01'); // sem dej své datum narození
  const lifeExpectancyYears = 85;       // můžeš změnit třeba na 80, 85, 90
  // ======================

  const now = new Date();

  const msInWeek = 1000 * 60 * 60 * 24 * 7;
  const weeksLived = Math.max(0, Math.floor((now.getTime() - birth.getTime()) / msInWeek));
  const totalWeeks = lifeExpectancyYears * 52;
  const weeksLeft = Math.max(0, totalWeeks - weeksLived);

  const ageYears = Math.floor((now.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24 * 365.2425));
  const percent = Math.min(100, Math.max(0, (weeksLived / totalWeeks) * 100));

  const cols = 52;
  const rows = Math.ceil(totalWeeks / cols);

  const dotSize = 12;
  const gap = 8;

  const gridWidth = cols * dotSize + (cols - 1) * gap;
  const gridHeight = rows * dotSize + (rows - 1) * gap;

  // bezpečné odsazení pro lock screen
  const topSafe = 260;
  const bottomSafe = 180;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          background: '#000000',
          color: '#ffffff',
          fontFamily: 'system-ui, sans-serif',
          padding: '0 88px',
          boxSizing: 'border-box',
        }}
      >
        {/* Horní část */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            marginTop: `${topSafe}px`,
            marginBottom: '70px',
          }}
        >
          <div
            style={{
              fontSize: 34,
              opacity: 0.7,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            memento mori
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: '20px',
              marginTop: '18px',
            }}
          >
            <div style={{ fontSize: 92, fontWeight: 700, lineHeight: 1 }}>
              {weeksLeft.toLocaleString('cs-CZ')}
            </div>
            <div style={{ fontSize: 30, opacity: 0.72 }}>
              týdnů zbývá
            </div>
          </div>

          <div
            style={{
              marginTop: '18px',
              fontSize: 28,
              opacity: 0.5,
            }}
          >
            věk {ageYears} let · {weeksLived.toLocaleString('cs-CZ')} / {totalWeeks.toLocaleString('cs-CZ')} týdnů · {percent.toFixed(1)} %
          </div>
        </div>

        {/* Mřížka */}
        <div
          style={{
            width: `${gridWidth}px`,
            height: `${gridHeight}px`,
            display: 'flex',
            flexWrap: 'wrap',
            gap: `${gap}px`,
            alignSelf: 'center',
            marginBottom: `${bottomSafe}px`,
          }}
        >
          {Array.from({ length: totalWeeks }).map((_, i) => (
            <div
              key={i}
              style={{
                width: `${dotSize}px`,
                height: `${dotSize}px`,
                borderRadius: '999px',
                background: i < weeksLived ? '#FFFFFF' : '#2A2A2A',
                opacity: i < weeksLived ? 1 : 1,
              }}
            />
          ))}
        </div>
      </div>
    ),
    {
      width: 1206,
      height: 2622,
    }
  );
}