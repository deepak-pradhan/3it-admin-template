<script lang="ts">
	import { X } from 'lucide-svelte';
	import type { Snippet } from 'svelte';

	interface Props {
		open: boolean;
		title: string;
		onClose: () => void;
		children: Snippet;
		footer?: Snippet;
		size?: 'sm' | 'md' | 'lg' | 'xl';
	}

	let { open, title, onClose, children, footer, size = 'md' }: Props = $props();

	const sizeClasses = {
		sm: 'max-w-sm',
		md: 'max-w-md',
		lg: 'max-w-lg',
		xl: 'max-w-xl'
	};

	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape') {
			onClose();
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} />

{#if open}
	<!-- Backdrop -->
	<div
		class="fixed inset-0 z-50 flex items-center justify-center p-4"
		role="dialog"
		aria-modal="true"
	>
		<!-- Overlay -->
		<div class="fixed inset-0 bg-black/60 backdrop-blur-sm" onclick={onClose}></div>

		<!-- Modal content -->
		<div class="relative w-full {sizeClasses[size]} glass-card">
			<!-- Header -->
			<div class="flex items-center justify-between p-4 border-b border-white/10">
				<h2 class="text-lg font-semibold text-white">{title}</h2>
				<button
					class="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
					onclick={onClose}
				>
					<X class="w-5 h-5 text-gray-400" />
				</button>
			</div>

			<!-- Body -->
			<div class="p-4">
				{@render children()}
			</div>

			<!-- Footer -->
			{#if footer}
				<div class="flex items-center justify-end gap-3 p-4 border-t border-white/10">
					{@render footer()}
				</div>
			{/if}
		</div>
	</div>
{/if}
