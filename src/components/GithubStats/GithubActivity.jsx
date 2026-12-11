import { GitHubCalendar } from 'react-github-calendar';

const githubTheme = {
  light: ['#ebedf0', '#9be9a8', '#40c463', '#30a14e', '#216e39'],
};

export default function GithubActivity() {
  return (
    <section style={styles.wrapper}>
      <h2 style={styles.title}>My GitHub Activity</h2>

      <div style={styles.card}>
        <GitHubCalendar
          username="Avishka14"
          colorScheme="light"
          theme={githubTheme}
          blockSize={13}
          blockMargin={4}
          fontSize={13}
          showWeekdayLabels
        />
      </div>
    </section>
  );
}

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