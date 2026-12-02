import SearchHighlight from '@apps/search/map/SearchHighlight';
import useHoverable from '@apps/search/map/useHoverable';
import useSelectable from '@apps/search/map/useSelectable';
import { SearchList, useCachedHits } from '@performant-software/core-data';
import { useNavigate } from '@peripleo/peripleo';
import { getAttributes, getHitValue } from '@utils/search';
import clsx from 'clsx';
import { useCallback, useMemo } from 'react';
import _ from 'underscore';
import { useSearchConfig } from '@apps/search/SearchConfigContext';

/**
 * Muted colors for tags such as a record's project. The same value always gets the same color, so
 * records from different projects are easy to tell apart in the list.
 */
const TAG_COLORS = [
  { background: '#e6eef5', text: '#2f4f6b', dot: '#4a7aa3' },
  { background: '#f3ebe1', text: '#6b4a2a', dot: '#b07a43' },
  { background: '#e7f0e6', text: '#35583a', dot: '#5b8f61' },
  { background: '#efe7f2', text: '#563d63', dot: '#8a64a0' },
  { background: '#f5e8e8', text: '#6e3535', dot: '#b05c5c' },
  { background: '#e5f0f0', text: '#2d5a5a', dot: '#4f9090' }
];

const getTagColor = (value: string) => {
  let hash = 0;

  for (let i = 0; i < value.length; i += 1) {
    hash = ((hash * 31) + value.charCodeAt(i)) % 1000003;
  }

  return TAG_COLORS[hash % TAG_COLORS.length];
};

interface Props {
  className?: string;
}

const ListView = (props: Props) => {
  const config = useSearchConfig();
  const hits = useCachedHits();
  const navigate = useNavigate();

  const { isHover, onPointEnter, onPointLeave } = useHoverable();
  const { isSelected } = useSelectable();

  /**
   * List of attributes to display in the search list
   */
  const attributes = useMemo(() => _.map(getAttributes(config), (attr) => ({
    render: (hit) => getHitValue(hit, attr),
    ...attr
  })), [config]);

  /**
   * Navigates to the selected hit.
   */
  const onRowClick = useCallback((hit) => {
    navigate(`${config.route}/${hit.id}`);
  }, []);

  /**
   * Renders the title for the passed item.
   */
  const renderItemTitle = useCallback((item) => (
    <div className='flex flex-col gap-1'>
      <SearchHighlight
        attribute={config.result_card.title}
        classNames={{
          highlight: 'text-base font-semibold line-clamp-3 leading-6'
        }}
        hit={item}
      />
      { _.map(config.result_card.tags || [], (tag) => {
        const value = getHitValue(item, tag);

        if (!value) {
          return null;
        }

        const color = getTagColor(String(value));

        return (
          <span
            className='self-end inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-normal'
            key={tag.name}
            style={{ backgroundColor: color.background, color: color.text }}
          >
            <span
              className='h-1.5 w-1.5 rounded-full'
              style={{ backgroundColor: color.dot }}
            />
            { value }
          </span>
        );
      })}
    </div>
  ), [config]);

  return (
    <aside
      className={clsx(
        'flex',
        'flex-col',
        'h-full',
        'bg-white/80',
        'backdrop-blur-sm',
        'shadow-sm',
        props.className
      )}
    >
      <SearchList
        attributes={attributes}
        className='flex flex-col'
        isHighlight={(item) => isHover(item) || isSelected(item)}
        items={hits}
        itemTitle={renderItemTitle}
        onItemClick={onRowClick}
        onItemPointerEnter={onPointEnter}
        onItemPointerLeave={onPointLeave}
      />
    </aside>
  );
};

export default ListView;
