/**
 * Muted colors for tags such as a record's project. The same value always gets the same color, so
 * records from different projects are easy to tell apart in a list of results.
 */
const TAG_COLORS = [
  { background: '#e6eef5', text: '#2f4f6b', dot: '#4a7aa3' },
  { background: '#f3ebe1', text: '#6b4a2a', dot: '#b07a43' },
  { background: '#e7f0e6', text: '#35583a', dot: '#5b8f61' },
  { background: '#efe7f2', text: '#563d63', dot: '#8a64a0' },
  { background: '#f5e8e8', text: '#6e3535', dot: '#b05c5c' },
  { background: '#e5f0f0', text: '#2d5a5a', dot: '#4f9090' }
];

export const getTagColor = (value: string) => {
  let hash = 0;

  for (let i = 0; i < value.length; i += 1) {
    hash = ((hash * 31) + value.charCodeAt(i)) % 1000003;
  }

  return TAG_COLORS[hash % TAG_COLORS.length];
};

interface Props {
  value: string;
}

/**
 * A small pill with a colored dot, drawn under a result's name and aligned to the right.
 */
const ColoredTag = (props: Props) => {
  const color = getTagColor(String(props.value));

  return (
    <span
      className='self-end inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-normal'
      style={{ backgroundColor: color.background, color: color.text }}
    >
      <span
        className='h-1.5 w-1.5 rounded-full'
        style={{ backgroundColor: color.dot }}
      />
      { props.value }
    </span>
  );
};

export default ColoredTag;
