<script lang="ts" generics="T extends Record<string, unknown>">
	import { ChevronLeft, ChevronRight } from 'lucide-svelte';
	import type { Snippet } from 'svelte';

	interface Column<T> {
		key: keyof T | string;
		label: string;
		sortable?: boolean;
		render?: (item: T) => string;
	}

	interface Props {
		data: T[];
		columns: Column<T>[];
		page?: number;
		pageSize?: number;
		total?: number;
		loading?: boolean;
		onPageChange?: (page: number) => void;
		actions?: Snippet<[T]>;
	}

	let {
		data,
		columns,
		page = 1,
		pageSize = 10,
		total = 0,
		loading = false,
		onPageChange,
		actions
	}: Props = $props();

	const totalPages = $derived(Math.ceil(total / pageSize) || 1);

	function getValue(item: T, key: string): unknown {
		const keys = key.split('.');
		let value: unknown = item;
		for (const k of keys) {
			value = (value as Record<string, unknown>)?.[k];
		}
		return value;
	}
</script>

<div class="glass-card overflow-hidden">
	<div class="overflow-x-auto">
		<table class="w-full">
			<thead>
				<tr class="bg-white/5">
					{#each columns as column}
						<th class="text-left px-4 py-3 text-sm font-medium text-gray-400">
							{column.label}
						</th>
					{/each}
					{#if actions}
						<th class="text-right px-4 py-3 text-sm font-medium text-gray-400">Actions</th>
					{/if}
				</tr>
			</thead>
			<tbody>
				{#if loading}
					<tr>
						<td colspan={columns.length + (actions ? 1 : 0)} class="px-4 py-8 text-center text-gray-400">
							Loading...
						</td>
					</tr>
				{:else if data.length === 0}
					<tr>
						<td colspan={columns.length + (actions ? 1 : 0)} class="px-4 py-8 text-center text-gray-400">
							No data found
						</td>
					</tr>
				{:else}
					{#each data as item}
						<tr class="border-t border-white/5 hover:bg-white/5 transition-colors">
							{#each columns as column}
								<td class="px-4 py-3 text-sm text-gray-300">
									{#if column.render}
										{column.render(item)}
									{:else}
										{getValue(item, column.key as string) ?? '-'}
									{/if}
								</td>
							{/each}
							{#if actions}
								<td class="px-4 py-3 text-right">
									{@render actions(item)}
								</td>
							{/if}
						</tr>
					{/each}
				{/if}
			</tbody>
		</table>
	</div>

	<!-- Pagination -->
	{#if total > pageSize}
		<div class="flex items-center justify-between px-4 py-3 border-t border-white/10">
			<span class="text-sm text-gray-400">
				Showing {(page - 1) * pageSize + 1} to {Math.min(page * pageSize, total)} of {total}
			</span>
			<div class="flex items-center gap-2">
				<button
					class="p-2 rounded-lg hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed"
					disabled={page <= 1}
					onclick={() => onPageChange?.(page - 1)}
				>
					<ChevronLeft class="w-4 h-4 text-gray-400" />
				</button>
				<span class="text-sm text-gray-300">Page {page} of {totalPages}</span>
				<button
					class="p-2 rounded-lg hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed"
					disabled={page >= totalPages}
					onclick={() => onPageChange?.(page + 1)}
				>
					<ChevronRight class="w-4 h-4 text-gray-400" />
				</button>
			</div>
		</div>
	{/if}
</div>
