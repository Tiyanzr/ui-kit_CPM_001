import { forwardRef } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import { TaskListItem } from './TaskListItem';
import type { TaskListItemData } from './TaskListItem';
import styles from './TaskList.module.scss';

type SectionProps = ComponentProps<'section'>;

export type TaskListProps = Omit<SectionProps, 'title' | 'onSelect'> & {
    /** Judul kolom, tampil uppercase. Default `IT Task List`. */
    title?: ReactNode;
    /**
     * Teks di kanan header. Default `{jumlah} TASKS` kalau `items`/`count`
     * tersedia, selain itu kosong.
     */
    meta?: ReactNode;
    /** Sumber data baris; kalau kosong dipakai `children`. */
    items?: TaskListItemData[];
    /** Jumlah task di header kalau `items` tidak dipakai (mis. render manual). */
    count?: number;
    /** `taskId` baris yang sedang terpilih (controlled). */
    selectedId?: string;
    /** Dipanggil dengan `taskId` saat baris diklik. */
    onSelect?: (taskId: string) => void;
    /** Tampilkan grip drag di semua baris hasil `items`; default `true`. */
    showDragHandles?: boolean;
    /** Sembunyikan baris header (mis. kalau judul sudah ada di luar). */
    hideHeader?: boolean;
};

const cx = (...classes: Array<string | false | undefined>) =>
    classes.filter(Boolean).join(' ');

export const TaskList = forwardRef<HTMLElement, TaskListProps>(
    (
        {
            title = 'IT Task List',
            meta,
            items,
            count,
            selectedId,
            onSelect,
            showDragHandles = true,
            hideHeader = false,
            className,
            children,
            ...rest
        },
        ref
    ) => {
        const total = count ?? items?.length;
        const metaContent =
            meta ?? (total != null ? `${total} TASKS` : null);

        const rows =
            items && items.length > 0
                ? items.map((item) => (
                      <TaskListItem
                          key={item.taskId}
                          {...item}
                          selected={selectedId === item.taskId}
                          dragHandle={showDragHandles}
                          onSelect={
                              onSelect
                                  ? () => onSelect(item.taskId)
                                  : undefined
                          }
                      />
                  ))
                : children;

        return (
            <section
                ref={ref}
                {...rest}
                className={cx(styles.taskList, className)}
            >
                {!hideHeader && (
                    <header className={styles.header}>
                        {title ? <h2 className={styles.heading}>{title}</h2> : null}
                        {metaContent ? (
                            <span className={styles.count}>{metaContent}</span>
                        ) : null}
                    </header>
                )}
                <ul className={styles.list} role="list">
                    {rows}
                </ul>
            </section>
        );
    }
);

TaskList.displayName = 'TaskList';
