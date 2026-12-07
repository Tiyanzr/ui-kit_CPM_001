import { useState } from 'react';
import type { CSSProperties } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { TaskList } from './TaskList';
import type { TaskListProps } from './TaskList';
import { TaskListItem } from './TaskListItem';
import type { TaskListItemData } from './TaskListItem';

const tasks: TaskListItemData[] = [
    { taskId: 'IT-01', title: 'Schema Freeze', phase: 'Database', duration: 2, critical: true },
    { taskId: 'IT-02', title: 'DB Snapshot', phase: 'Database', duration: 2, critical: true },
    { taskId: 'IT-03', title: 'IAM Policy Sync', phase: 'Security', duration: 2 },
    { taskId: 'IT-04', title: 'ETL Cutover', phase: 'Compute', duration: 4, critical: true },
    { taskId: 'IT-05', title: 'K8s Ingress Mesh', phase: 'Network', duration: 2 },
    { taskId: 'IT-06', title: 'Vault Rotation', phase: 'Security', duration: 1 },
    { taskId: 'IT-07', title: 'ERP Core Cutover', phase: 'Compute', duration: 3, critical: true },
    { taskId: 'IT-08', title: 'Legacy VPN Drain', phase: 'Network', duration: 2 },
    { taskId: 'IT-09', title: 'LB VIP Flip', phase: 'Network', duration: 2, critical: true },
    { taskId: 'IT-10', title: 'Smoke Signoff', phase: 'Validation', duration: 1, critical: true },
];

const meta = {
    title: 'Components/TaskList',
    component: TaskList,
    tags: ['autodocs'],
    args: { items: tasks, title: 'IT Task List' },
    argTypes: {
        title: { control: 'text' },
        showDragHandles: { control: 'boolean' },
        hideHeader: { control: 'boolean' },
        selectedId: { control: false },
        onSelect: { action: 'selected' },
    },
    decorators: [
        (Story) => (
            <div style={{ width: 224 }}>
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof TaskList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const CriticalOnly: Story = {
    args: { items: tasks.filter((task) => task.critical) },
};

const SelectableTaskList = (args: TaskListProps) => {
    const [selectedId, setSelectedId] = useState<string | undefined>('IT-04');

    return (
        <TaskList {...args} selectedId={selectedId} onSelect={setSelectedId} />
    );
};

export const Selectable: Story = {
    render: (args) => <SelectableTaskList {...args} />,
};

export const CompactRows: Story = {
    args: {
        style: { '--task-list-row-height': '72px' } as CSSProperties,
        count: tasks.length,
    },
};

export const ManualItems: Story = {
    args: { items: undefined, count: 2, title: 'Sprint Backlog' },
    render: (args) => (
        <TaskList {...args}>
            <TaskListItem
                taskId="IT-11"
                title="Backlog grooming"
                meta="Planned"
            />
            <TaskListItem
                taskId="IT-12"
                title="Retro & signoff"
                meta="Planned"
                dragHandle={false}
            />
        </TaskList>
    ),
};
