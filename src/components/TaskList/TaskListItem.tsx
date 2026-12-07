import { forwardRef } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import styles from './TaskList.module.scss';

type LiProps = ComponentProps<'li'>;

export type TaskListItemData = {
    /** Kode task, mis. `IT-01`. */
    taskId: string;
    /** Nama task yang tampil sebagai judul baris. */
    title: string;
    /** Fase/domain task, mis. `Database`. */
    phase?: string;
    /** Durasi dalam hari (ditampilkan sebagai `2D`). */
    duration?: number;
    /** Ganti teks meta sepenuhnya; kalau diisi, `phase`/`duration` diabaikan. */
    meta?: ReactNode;
    /** Task ada di critical path: rail kiri jadi warna danger. */
    critical?: boolean;
};

export type TaskListItemProps = Omit<LiProps, 'id' | 'title' | 'onSelect'> &
    TaskListItemData & {
        /** Baris sedang terpilih (dipakai juga untuk `aria-pressed`). */
        selected?: boolean;
        /** Tampilkan grip drag di kanan; default `true`. */
        dragHandle?: boolean;
        /**
         * Kalau diisi, isi baris dibungkus `<button>` supaya bisa diklik dan
         * dioperasikan dengan keyboard. Tanpa ini baris hanya teks statis.
         */
        onSelect?: () => void;
    };

const cx = (...classes: Array<string | false | undefined>) =>
    classes.filter(Boolean).join(' ');

export const TaskListItem = forwardRef<HTMLLIElement, TaskListItemProps>(
    (
        {
            taskId,
            title,
            phase,
            duration,
            meta,
            critical = false,
            selected = false,
            dragHandle = true,
            onSelect,
            className,
            ...rest
        },
        ref
    ) => {
        const metaContent =
            meta ??
            [phase, duration != null ? `${duration}D` : null]
                .filter(Boolean)
                .join(' · ');

        const content = (
            <>
                <span className={styles.labels}>
                    <span className={styles.id}>{taskId}</span>
                    <span className={styles.title}>{title}</span>
                    {metaContent ? (
                        <span className={styles.meta}>{metaContent}</span>
                    ) : null}
                </span>
                {dragHandle && <span className={styles.grip} aria-hidden="true" />}
            </>
        );

        return (
            <li
                ref={ref}
                {...rest}
                className={cx(
                    styles.item,
                    critical && styles.critical,
                    selected && styles.selected,
                    onSelect && styles.interactive,
                    className
                )}
            >
                <span className={styles.rail} aria-hidden="true" />
                {onSelect ? (
                    <button
                        type="button"
                        className={styles.body}
                        aria-pressed={selected}
                        onClick={onSelect}
                    >
                        {content}
                    </button>
                ) : (
                    <div className={styles.body}>{content}</div>
                )}
            </li>
        );
    }
);

TaskListItem.displayName = 'TaskListItem';
