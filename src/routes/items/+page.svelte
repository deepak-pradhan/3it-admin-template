<script lang="ts">
	import { Plus, Pencil, Trash2 } from 'lucide-svelte';
	import { DataTable, Modal, PageHeader } from '$lib/components';

	interface Item {
		id: number;
		title: string;
		description: string;
		price: number;
		is_published: boolean;
		created_at: string;
	}

	// Mock data - replace with API calls
	let items = $state<Item[]>([
		{ id: 1, title: 'Product A', description: 'Description for product A', price: 29.99, is_published: true, created_at: '2024-01-15' },
		{ id: 2, title: 'Product B', description: 'Description for product B', price: 49.99, is_published: true, created_at: '2024-01-20' },
		{ id: 3, title: 'Product C', description: 'Description for product C', price: 19.99, is_published: false, created_at: '2024-02-01' },
		{ id: 4, title: 'Service X', description: 'Service description', price: 99.99, is_published: true, created_at: '2024-02-10' },
		{ id: 5, title: 'Service Y', description: 'Another service', price: 149.99, is_published: true, created_at: '2024-02-15' }
	]);

	let showModal = $state(false);
	let editingItem = $state<Item | null>(null);
	let formData = $state({ title: '', description: '', price: 0, is_published: true });

	const columns = [
		{ key: 'id', label: 'ID' },
		{ key: 'title', label: 'Title' },
		{ key: 'description', label: 'Description' },
		{
			key: 'price',
			label: 'Price',
			render: (item: Item) => `$${item.price.toFixed(2)}`
		},
		{
			key: 'is_published',
			label: 'Status',
			render: (item: Item) => item.is_published ? 'Published' : 'Draft'
		},
		{ key: 'created_at', label: 'Created' }
	];

	function openCreateModal() {
		editingItem = null;
		formData = { title: '', description: '', price: 0, is_published: true };
		showModal = true;
	}

	function openEditModal(item: Item) {
		editingItem = item;
		formData = {
			title: item.title,
			description: item.description,
			price: item.price,
			is_published: item.is_published
		};
		showModal = true;
	}

	function closeModal() {
		showModal = false;
		editingItem = null;
	}

	function handleSubmit() {
		if (editingItem) {
			// Update existing item
			items = items.map((i) =>
				i.id === editingItem!.id ? { ...i, ...formData } : i
			);
		} else {
			// Create new item
			const newItem: Item = {
				id: Math.max(...items.map((i) => i.id)) + 1,
				...formData,
				created_at: new Date().toISOString().split('T')[0]
			};
			items = [...items, newItem];
		}
		closeModal();
	}

	function deleteItem(item: Item) {
		if (confirm(`Are you sure you want to delete "${item.title}"?`)) {
			items = items.filter((i) => i.id !== item.id);
		}
	}
</script>

<svelte:head>
	<title>Items | Admin</title>
</svelte:head>

<PageHeader title="Items" description="Manage products and services">
	{#snippet actions()}
		<button class="btn btn-primary flex items-center gap-2" onclick={openCreateModal}>
			<Plus class="w-4 h-4" />
			Add Item
		</button>
	{/snippet}
</PageHeader>

<DataTable data={items} {columns} total={items.length}>
	{#snippet actions(item: Item)}
		<div class="flex items-center justify-end gap-2">
			<button
				class="p-2 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
				onclick={() => openEditModal(item)}
			>
				<Pencil class="w-4 h-4" />
			</button>
			<button
				class="p-2 rounded-lg hover:bg-white/10 text-gray-400 hover:text-red-400 transition-colors"
				onclick={() => deleteItem(item)}
			>
				<Trash2 class="w-4 h-4" />
			</button>
		</div>
	{/snippet}
</DataTable>

<!-- Create/Edit Modal -->
<Modal
	open={showModal}
	title={editingItem ? 'Edit Item' : 'Create Item'}
	onClose={closeModal}
	size="lg"
>
	<form onsubmit={(e) => { e.preventDefault(); handleSubmit(); }} class="space-y-4">
		<div>
			<label for="title" class="block text-sm font-medium text-gray-300 mb-1">
				Title
			</label>
			<input
				id="title"
				type="text"
				bind:value={formData.title}
				class="w-full"
				required
			/>
		</div>

		<div>
			<label for="description" class="block text-sm font-medium text-gray-300 mb-1">
				Description
			</label>
			<textarea
				id="description"
				bind:value={formData.description}
				class="w-full min-h-[80px]"
				rows="3"
			></textarea>
		</div>

		<div>
			<label for="price" class="block text-sm font-medium text-gray-300 mb-1">
				Price
			</label>
			<input
				id="price"
				type="number"
				step="0.01"
				min="0"
				bind:value={formData.price}
				class="w-full"
				required
			/>
		</div>

		<div class="flex items-center gap-2">
			<input
				id="is_published"
				type="checkbox"
				bind:checked={formData.is_published}
				class="w-4 h-4 rounded"
			/>
			<label for="is_published" class="text-sm text-gray-300">Published</label>
		</div>
	</form>

	{#snippet footer()}
		<button class="btn btn-secondary" onclick={closeModal}>Cancel</button>
		<button class="btn btn-primary" onclick={handleSubmit}>
			{editingItem ? 'Update' : 'Create'}
		</button>
	{/snippet}
</Modal>
