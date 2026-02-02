<script lang="ts">
	import { Plus, Pencil, Trash2 } from 'lucide-svelte';
	import { DataTable, Modal, PageHeader } from '$lib/components';

	interface User {
		id: number;
		email: string;
		full_name: string;
		is_active: boolean;
		created_at: string;
	}

	// Mock data - replace with API calls
	let users = $state<User[]>([
		{ id: 1, email: 'john@example.com', full_name: 'John Doe', is_active: true, created_at: '2024-01-15' },
		{ id: 2, email: 'jane@example.com', full_name: 'Jane Smith', is_active: true, created_at: '2024-01-20' },
		{ id: 3, email: 'bob@example.com', full_name: 'Bob Wilson', is_active: false, created_at: '2024-02-01' },
		{ id: 4, email: 'alice@example.com', full_name: 'Alice Brown', is_active: true, created_at: '2024-02-10' },
		{ id: 5, email: 'charlie@example.com', full_name: 'Charlie Davis', is_active: true, created_at: '2024-02-15' }
	]);

	let showModal = $state(false);
	let editingUser = $state<User | null>(null);
	let formData = $state({ email: '', full_name: '', is_active: true });

	const columns = [
		{ key: 'id', label: 'ID' },
		{ key: 'full_name', label: 'Name' },
		{ key: 'email', label: 'Email' },
		{
			key: 'is_active',
			label: 'Status',
			render: (user: User) => user.is_active ? 'Active' : 'Inactive'
		},
		{ key: 'created_at', label: 'Created' }
	];

	function openCreateModal() {
		editingUser = null;
		formData = { email: '', full_name: '', is_active: true };
		showModal = true;
	}

	function openEditModal(user: User) {
		editingUser = user;
		formData = { email: user.email, full_name: user.full_name, is_active: user.is_active };
		showModal = true;
	}

	function closeModal() {
		showModal = false;
		editingUser = null;
	}

	function handleSubmit() {
		if (editingUser) {
			// Update existing user
			users = users.map((u) =>
				u.id === editingUser!.id ? { ...u, ...formData } : u
			);
		} else {
			// Create new user
			const newUser: User = {
				id: Math.max(...users.map((u) => u.id)) + 1,
				...formData,
				created_at: new Date().toISOString().split('T')[0]
			};
			users = [...users, newUser];
		}
		closeModal();
	}

	function deleteUser(user: User) {
		if (confirm(`Are you sure you want to delete ${user.full_name}?`)) {
			users = users.filter((u) => u.id !== user.id);
		}
	}
</script>

<svelte:head>
	<title>Users | Admin</title>
</svelte:head>

<PageHeader title="Users" description="Manage user accounts">
	{#snippet actions()}
		<button class="btn btn-primary flex items-center gap-2" onclick={openCreateModal}>
			<Plus class="w-4 h-4" />
			Add User
		</button>
	{/snippet}
</PageHeader>

<DataTable data={users} {columns} total={users.length}>
	{#snippet actions(user: User)}
		<div class="flex items-center justify-end gap-2">
			<button
				class="p-2 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
				onclick={() => openEditModal(user)}
			>
				<Pencil class="w-4 h-4" />
			</button>
			<button
				class="p-2 rounded-lg hover:bg-white/10 text-gray-400 hover:text-red-400 transition-colors"
				onclick={() => deleteUser(user)}
			>
				<Trash2 class="w-4 h-4" />
			</button>
		</div>
	{/snippet}
</DataTable>

<!-- Create/Edit Modal -->
<Modal open={showModal} title={editingUser ? 'Edit User' : 'Create User'} onClose={closeModal}>
	<form onsubmit={(e) => { e.preventDefault(); handleSubmit(); }} class="space-y-4">
		<div>
			<label for="full_name" class="block text-sm font-medium text-gray-300 mb-1">
				Full Name
			</label>
			<input
				id="full_name"
				type="text"
				bind:value={formData.full_name}
				class="w-full"
				required
			/>
		</div>

		<div>
			<label for="email" class="block text-sm font-medium text-gray-300 mb-1">
				Email
			</label>
			<input
				id="email"
				type="email"
				bind:value={formData.email}
				class="w-full"
				required
			/>
		</div>

		<div class="flex items-center gap-2">
			<input
				id="is_active"
				type="checkbox"
				bind:checked={formData.is_active}
				class="w-4 h-4 rounded"
			/>
			<label for="is_active" class="text-sm text-gray-300">Active</label>
		</div>
	</form>

	{#snippet footer()}
		<button class="btn btn-secondary" onclick={closeModal}>Cancel</button>
		<button class="btn btn-primary" onclick={handleSubmit}>
			{editingUser ? 'Update' : 'Create'}
		</button>
	{/snippet}
</Modal>
