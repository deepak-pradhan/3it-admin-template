<script lang="ts">
	import '../app.css';
	import { page } from '$app/stores';
	import {
		LayoutDashboard,
		Users,
		FileText,
		Settings,
		ChevronLeft,
		ChevronRight,
		Bell,
		Search,
		Menu,
		LogOut
	} from 'lucide-svelte';

	let { children } = $props();

	let sidebarCollapsed = $state(false);
	let mobileMenuOpen = $state(false);

	const navItems = [
		{ href: '/', label: 'Dashboard', icon: LayoutDashboard },
		{ href: '/users', label: 'Users', icon: Users },
		{ href: '/items', label: 'Items', icon: FileText },
		{ href: '/settings', label: 'Settings', icon: Settings }
	];

	function isActive(href: string, currentPath: string): boolean {
		if (href === '/') return currentPath === '/';
		return currentPath.startsWith(href);
	}
</script>

<div class="flex h-screen overflow-hidden">
	<!-- Sidebar -->
	<aside
		class="hidden lg:flex flex-col bg-black/30 border-r border-white/10 transition-all duration-300 {sidebarCollapsed
			? 'w-16'
			: 'w-64'}"
	>
		<!-- Logo -->
		<div class="h-16 flex items-center justify-between px-4 border-b border-white/10">
			{#if !sidebarCollapsed}
				<span class="text-xl font-bold text-white">Admin</span>
			{/if}
			<button
				onclick={() => (sidebarCollapsed = !sidebarCollapsed)}
				class="p-2 rounded-lg hover:bg-white/10 transition-colors"
			>
				{#if sidebarCollapsed}
					<ChevronRight class="w-5 h-5 text-gray-400" />
				{:else}
					<ChevronLeft class="w-5 h-5 text-gray-400" />
				{/if}
			</button>
		</div>

		<!-- Navigation -->
		<nav class="flex-1 p-4 space-y-2">
			{#each navItems as item}
				{@const active = isActive(item.href, $page.url.pathname)}
				<a
					href={item.href}
					class="flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors {active
						? 'bg-primary text-white'
						: 'text-gray-400 hover:bg-white/10 hover:text-white'}"
					title={sidebarCollapsed ? item.label : undefined}
				>
					<item.icon class="w-5 h-5 flex-shrink-0" />
					{#if !sidebarCollapsed}
						<span>{item.label}</span>
					{/if}
				</a>
			{/each}
		</nav>

		<!-- User section -->
		<div class="p-4 border-t border-white/10">
			<button
				class="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-gray-400 hover:bg-white/10 hover:text-white transition-colors"
			>
				<LogOut class="w-5 h-5 flex-shrink-0" />
				{#if !sidebarCollapsed}
					<span>Logout</span>
				{/if}
			</button>
		</div>
	</aside>

	<!-- Mobile sidebar overlay -->
	{#if mobileMenuOpen}
		<div class="fixed inset-0 z-40 lg:hidden">
			<div class="fixed inset-0 bg-black/50" onclick={() => (mobileMenuOpen = false)}></div>
			<aside class="fixed inset-y-0 left-0 w-64 bg-bg-dark border-r border-white/10 z-50">
				<div class="h-16 flex items-center justify-between px-4 border-b border-white/10">
					<span class="text-xl font-bold text-white">Admin</span>
					<button
						onclick={() => (mobileMenuOpen = false)}
						class="p-2 rounded-lg hover:bg-white/10"
					>
						<ChevronLeft class="w-5 h-5 text-gray-400" />
					</button>
				</div>
				<nav class="p-4 space-y-2">
					{#each navItems as item}
						{@const active = isActive(item.href, $page.url.pathname)}
						<a
							href={item.href}
							onclick={() => (mobileMenuOpen = false)}
							class="flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors {active
								? 'bg-primary text-white'
								: 'text-gray-400 hover:bg-white/10 hover:text-white'}"
						>
							<item.icon class="w-5 h-5" />
							<span>{item.label}</span>
						</a>
					{/each}
				</nav>
			</aside>
		</div>
	{/if}

	<!-- Main content -->
	<div class="flex-1 flex flex-col overflow-hidden">
		<!-- Top header -->
		<header class="h-16 flex items-center justify-between px-4 lg:px-6 border-b border-white/10 bg-black/20">
			<div class="flex items-center gap-4">
				<button
					class="lg:hidden p-2 rounded-lg hover:bg-white/10"
					onclick={() => (mobileMenuOpen = true)}
				>
					<Menu class="w-5 h-5 text-gray-400" />
				</button>

				<!-- Search -->
				<div class="hidden sm:flex items-center gap-2 px-3 py-2 bg-white/5 rounded-lg border border-white/10">
					<Search class="w-4 h-4 text-gray-500" />
					<input
						type="text"
						placeholder="Search..."
						class="bg-transparent border-none outline-none text-sm w-48 text-white placeholder:text-gray-500"
					/>
				</div>
			</div>

			<div class="flex items-center gap-4">
				<!-- Notifications -->
				<button class="relative p-2 rounded-lg hover:bg-white/10">
					<Bell class="w-5 h-5 text-gray-400" />
					<span class="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full"></span>
				</button>

				<!-- User avatar -->
				<div class="flex items-center gap-3">
					<div class="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
						<span class="text-sm font-medium text-primary">A</span>
					</div>
					<span class="hidden sm:block text-sm text-gray-300">Admin User</span>
				</div>
			</div>
		</header>

		<!-- Page content -->
		<main class="flex-1 overflow-auto p-4 lg:p-6">
			{@render children()}
		</main>
	</div>
</div>
