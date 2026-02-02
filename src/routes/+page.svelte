<script lang="ts">
	import { Users, FileText, DollarSign, TrendingUp, ArrowUp, ArrowDown } from 'lucide-svelte';

	// Example metrics - replace with real data from API
	const metrics = [
		{
			label: 'Total Users',
			value: '1,234',
			change: '+12%',
			trend: 'up',
			icon: Users,
			color: 'text-blue-400'
		},
		{
			label: 'Total Items',
			value: '567',
			change: '+8%',
			trend: 'up',
			icon: FileText,
			color: 'text-green-400'
		},
		{
			label: 'Revenue',
			value: '$12,345',
			change: '+23%',
			trend: 'up',
			icon: DollarSign,
			color: 'text-yellow-400'
		},
		{
			label: 'Growth',
			value: '45%',
			change: '-2%',
			trend: 'down',
			icon: TrendingUp,
			color: 'text-purple-400'
		}
	];

	// Recent activity - replace with real data
	const recentActivity = [
		{ id: 1, user: 'John Doe', action: 'Created new item', time: '2 minutes ago' },
		{ id: 2, user: 'Jane Smith', action: 'Updated profile', time: '15 minutes ago' },
		{ id: 3, user: 'Bob Wilson', action: 'Deleted item #42', time: '1 hour ago' },
		{ id: 4, user: 'Alice Brown', action: 'Registered account', time: '3 hours ago' },
		{ id: 5, user: 'Charlie Davis', action: 'Changed password', time: '5 hours ago' }
	];
</script>

<svelte:head>
	<title>Dashboard | Admin</title>
</svelte:head>

<div class="space-y-6">
	<!-- Page header -->
	<div>
		<h1 class="text-2xl font-bold text-white">Dashboard</h1>
		<p class="text-gray-400 mt-1">Welcome back! Here's what's happening.</p>
	</div>

	<!-- Metrics grid -->
	<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
		{#each metrics as metric}
			<div class="glass-card p-6">
				<div class="flex items-start justify-between">
					<div>
						<p class="text-sm text-gray-400">{metric.label}</p>
						<p class="text-2xl font-bold text-white mt-1">{metric.value}</p>
					</div>
					<div class="p-3 rounded-lg bg-white/5">
						<metric.icon class="w-5 h-5 {metric.color}" />
					</div>
				</div>
				<div class="flex items-center gap-1 mt-3">
					{#if metric.trend === 'up'}
						<ArrowUp class="w-4 h-4 text-green-400" />
						<span class="text-sm text-green-400">{metric.change}</span>
					{:else}
						<ArrowDown class="w-4 h-4 text-red-400" />
						<span class="text-sm text-red-400">{metric.change}</span>
					{/if}
					<span class="text-sm text-gray-500 ml-1">vs last month</span>
				</div>
			</div>
		{/each}
	</div>

	<!-- Content grid -->
	<div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
		<!-- Recent activity -->
		<div class="lg:col-span-2 glass-card p-6">
			<h2 class="text-lg font-semibold text-white mb-4">Recent Activity</h2>
			<div class="space-y-4">
				{#each recentActivity as activity}
					<div class="flex items-center gap-4 p-3 rounded-lg hover:bg-white/5 transition-colors">
						<div class="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
							<span class="text-sm font-medium text-primary">
								{activity.user.charAt(0)}
							</span>
						</div>
						<div class="flex-1 min-w-0">
							<p class="text-sm text-white truncate">{activity.user}</p>
							<p class="text-xs text-gray-400">{activity.action}</p>
						</div>
						<span class="text-xs text-gray-500 flex-shrink-0">{activity.time}</span>
					</div>
				{/each}
			</div>
		</div>

		<!-- Quick actions -->
		<div class="glass-card p-6">
			<h2 class="text-lg font-semibold text-white mb-4">Quick Actions</h2>
			<div class="space-y-3">
				<a href="/users" class="block w-full btn btn-secondary text-center">
					Manage Users
				</a>
				<a href="/items" class="block w-full btn btn-secondary text-center">
					View Items
				</a>
				<a href="/settings" class="block w-full btn btn-secondary text-center">
					Settings
				</a>
			</div>

			<!-- Stats summary -->
			<div class="mt-6 pt-6 border-t border-white/10">
				<h3 class="text-sm font-medium text-gray-400 mb-3">System Status</h3>
				<div class="space-y-2">
					<div class="flex justify-between items-center">
						<span class="text-sm text-gray-400">API Status</span>
						<span class="flex items-center gap-2">
							<span class="w-2 h-2 bg-green-400 rounded-full"></span>
							<span class="text-sm text-green-400">Online</span>
						</span>
					</div>
					<div class="flex justify-between items-center">
						<span class="text-sm text-gray-400">Database</span>
						<span class="flex items-center gap-2">
							<span class="w-2 h-2 bg-green-400 rounded-full"></span>
							<span class="text-sm text-green-400">Connected</span>
						</span>
					</div>
					<div class="flex justify-between items-center">
						<span class="text-sm text-gray-400">Last Backup</span>
						<span class="text-sm text-gray-300">2 hours ago</span>
					</div>
				</div>
			</div>
		</div>
	</div>
</div>
