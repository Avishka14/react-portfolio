import { cloneElement, useEffect, useMemo, useRef } from 'react';
import { GitHubCalendar } from 'react-github-calendar';

const githubTheme = {
  light: ['#ebedf0', '#9be9a8', '#40c463', '#30a14e', '#216e39'],
};

const DAY_MS = 24 * 60 * 60 * 1000;
const WEEK_STEP_MS = 22; // delay between each week column
const DAY_STEP_MS = 6; // small offset between days within a week

// The calendar shows roughly the last 12 months, so the reveal starts here.
function getRangeStart() {
  const now = new Date();
  const todayUtc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return todayUtc - 364 * DAY_MS;
}

export default function GithubActivity() {
  const cardRef = useRef(null);
  const rangeStart = useMemo(() => getRangeStart(), []);

  // Start the animation only once the card scrolls into view.
  // The class is toggled on the DOM node directly (this is purely visual),
  // so no React state or re-render is needed.
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('gh-in-view');
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('gh-in-view');
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Each square gets a delay based on its week and weekday, so the
  // grid fills in as a wave from left to right.
  const renderBlock = (block, activity) => {
    const dayIndex = Math.max(
      0,
      Math.round((Date.parse(activity.date) - rangeStart) / DAY_MS)
    );
    const delay =
      Math.floor(dayIndex / 7) * WEEK_STEP_MS + (dayIndex % 7) * DAY_STEP_MS;

    return cloneElement(block, {
      className: `${block.props.className ?? ''} gh-block`.trim(),
      style: { ...block.props.style, animationDelay: `${delay}ms` },
    });
  };

  return (
    <section style={styles.wrapper}>
      <style>{css}</style>

      <h2 style={styles.title}>My GitHub Activity</h2>

      <div
        ref={cardRef}
        className="gh-card"
        style={styles.card}
      >
        <GitHubCalendar
          username="Avishka14"
          colorScheme="light"
          theme={githubTheme}
          blockSize={13}
          blockMargin={4}
          fontSize={13}
          showWeekdayLabels
          renderBlock={renderBlock}
        />
      </div>
    </section>
  );
}

const css = `
  /* Hidden until the card is on screen */
  .gh-card:not(.gh-in-view) .gh-block {
    opacity: 0;
  }

  .gh-card .gh-block {
    transform-box: fill-box;
    transform-origin: center;
    transition: transform 0.15s ease;
  }

  /* "backwards" keeps squares hidden during their delay, then hands
     control back to normal styles so the hover effect still works. */
  .gh-card.gh-in-view .gh-block {
    animation: gh-pop 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) backwards;
  }

  .gh-card.gh-in-view .gh-block:hover {
    transform: scale(1.4);
  }

  @keyframes gh-pop {
    from {
      opacity: 0;
      transform: scale(0.2);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .gh-card:not(.gh-in-view) .gh-block {
      opacity: 1;
    }
    .gh-card.gh-in-view .gh-block {
      animation: none;
    }
    .gh-card .gh-block {
      transition: none;
    }
  }
`;

const styles = {
  wrapper: {
    padding: '2rem 1rem',
    textAlign: 'center',
  },
  title: {
    marginBottom: '1rem',
    color: '#1f2328',
  },
  card: {
    display: 'inline-block',
    maxWidth: '100%',
    overflowX: 'auto',
    background: '#ffffff',
    borderRadius: '6px',
    padding: '16px',
    color: '#1f2328',
  },
};