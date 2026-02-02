<script lang="ts">
	import { Save, Bell, Shield, Palette, Globe } from 'lucide-svelte';
	import { PageHeader } from '$lib/components';

	// Settings state - replace with real data from API/store
	let generalSettings = $state({
		siteName: 'My Admin',
		siteUrl: 'https://example.com',
		timezone: 'UTC',
		language: 'en'
	});

	let notificationSettings = $state({
		emailNotifications: true,
		pushNotifications: false,
		weeklyDigest: true
	});

	let securitySettings = $state({
		twoFactorAuth: false,
		sessionTimeout: 30,
		ipWhitelist: ''
	});

	let appearanceSettings = $state({
		theme: 'dark',
		compactMode: false,
		showAnimations: true
	});

	function saveSettings() {
		// Save to API
		console.log('Saving settings...', {
			generalSettings,
			notificationSettings,
			securitySettings,
			appearanceSettings
		});
		alert('Settings saved successfully!');
	}
</script>

<svelte:head>
	<title>Settings | Admin</title>
</svelte:head>

<PageHeader title="Settings" description="Manage application settings">
	{#snippet actions()}
		<button class="btn btn-primary flex items-center gap-2" onclick={saveSettings}>
			<Save class="w-4 h-4" />
			Save Changes
		</button>
	{/snippet}
</PageHeader>

<div class="space-y-6">
	<!-- General Settings -->
	<div class="glass-card p-6">
		<div class="flex items-center gap-3 mb-4">
			<div class="p-2 rounded-lg bg-blue-500/20">
				<Globe class="w-5 h-5 text-blue-400" />
			</div>
			<h2 class="text-lg font-semibold text-white">General</h2>
		</div>

		<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
			<div>
				<label for="siteName" class="block text-sm font-medium text-gray-300 mb-1">
					Site Name
				</label>
				<input
					id="siteName"
					type="text"
					bind:value={generalSettings.siteName}
					class="w-full"
				/>
			</div>

			<div>
				<label for="siteUrl" class="block text-sm font-medium text-gray-300 mb-1">
					Site URL
				</label>
				<input
					id="siteUrl"
					type="url"
					bind:value={generalSettings.siteUrl}
					class="w-full"
				/>
			</div>

			<div>
				<label for="timezone" class="block text-sm font-medium text-gray-300 mb-1">
					Timezone
				</label>
				<select id="timezone" bind:value={generalSettings.timezone} class="w-full">
					<option value="UTC">UTC</option>
					<option value="America/New_York">Eastern Time</option>
					<option value="America/Chicago">Central Time</option>
					<option value="America/Denver">Mountain Time</option>
					<option value="America/Los_Angeles">Pacific Time</option>
				</select>
			</div>

			<div>
				<label for="language" class="block text-sm font-medium text-gray-300 mb-1">
					Language
				</label>
				<select id="language" bind:value={generalSettings.language} class="w-full">
					<option value="en">English</option>
					<option value="es">Spanish</option>
					<option value="fr">French</option>
					<option value="de">German</option>
				</select>
			</div>
		</div>
	</div>

	<!-- Notification Settings -->
	<div class="glass-card p-6">
		<div class="flex items-center gap-3 mb-4">
			<div class="p-2 rounded-lg bg-yellow-500/20">
				<Bell class="w-5 h-5 text-yellow-400" />
			</div>
			<h2 class="text-lg font-semibold text-white">Notifications</h2>
		</div>

		<div class="space-y-4">
			<label class="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 cursor-pointer">
				<div>
					<p class="text-sm font-medium text-white">Email Notifications</p>
					<p class="text-xs text-gray-400">Receive notifications via email</p>
				</div>
				<input
					type="checkbox"
					bind:checked={notificationSettings.emailNotifications}
					class="w-5 h-5 rounded"
				/>
			</label>

			<label class="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 cursor-pointer">
				<div>
					<p class="text-sm font-medium text-white">Push Notifications</p>
					<p class="text-xs text-gray-400">Receive browser push notifications</p>
				</div>
				<input
					type="checkbox"
					bind:checked={notificationSettings.pushNotifications}
					class="w-5 h-5 rounded"
				/>
			</label>

			<label class="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 cursor-pointer">
				<div>
					<p class="text-sm font-medium text-white">Weekly Digest</p>
					<p class="text-xs text-gray-400">Receive a weekly summary email</p>
				</div>
				<input
					type="checkbox"
					bind:checked={notificationSettings.weeklyDigest}
					class="w-5 h-5 rounded"
				/>
			</label>
		</div>
	</div>

	<!-- Security Settings -->
	<div class="glass-card p-6">
		<div class="flex items-center gap-3 mb-4">
			<div class="p-2 rounded-lg bg-red-500/20">
				<Shield class="w-5 h-5 text-red-400" />
			</div>
			<h2 class="text-lg font-semibold text-white">Security</h2>
		</div>

		<div class="space-y-4">
			<label class="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 cursor-pointer">
				<div>
					<p class="text-sm font-medium text-white">Two-Factor Authentication</p>
					<p class="text-xs text-gray-400">Add an extra layer of security</p>
				</div>
				<input
					type="checkbox"
					bind:checked={securitySettings.twoFactorAuth}
					class="w-5 h-5 rounded"
				/>
			</label>

			<div class="p-3">
				<label for="sessionTimeout" class="block text-sm font-medium text-white mb-1">
					Session Timeout (minutes)
				</label>
				<input
					id="sessionTimeout"
					type="number"
					min="5"
					max="480"
					bind:value={securitySettings.sessionTimeout}
					class="w-full max-w-xs"
				/>
				<p class="text-xs text-gray-400 mt-1">Auto logout after inactivity</p>
			</div>

			<div class="p-3">
				<label for="ipWhitelist" class="block text-sm font-medium text-white mb-1">
					IP Whitelist
				</label>
				<textarea
					id="ipWhitelist"
					bind:value={securitySettings.ipWhitelist}
					placeholder="Enter IPs, one per line"
					class="w-full min-h-[80px]"
					rows="3"
				></textarea>
				<p class="text-xs text-gray-400 mt-1">Leave empty to allow all IPs</p>
			</div>
		</div>
	</div>

	<!-- Appearance Settings -->
	<div class="glass-card p-6">
		<div class="flex items-center gap-3 mb-4">
			<div class="p-2 rounded-lg bg-purple-500/20">
				<Palette class="w-5 h-5 text-purple-400" />
			</div>
			<h2 class="text-lg font-semibold text-white">Appearance</h2>
		</div>

		<div class="space-y-4">
			<div class="p-3">
				<label for="theme" class="block text-sm font-medium text-white mb-1">
					Theme
				</label>
				<select id="theme" bind:value={appearanceSettings.theme} class="w-full max-w-xs">
					<option value="dark">Dark</option>
					<option value="light">Light</option>
					<option value="system">System</option>
				</select>
			</div>

			<label class="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 cursor-pointer">
				<div>
					<p class="text-sm font-medium text-white">Compact Mode</p>
					<p class="text-xs text-gray-400">Reduce spacing and padding</p>
				</div>
				<input
					type="checkbox"
					bind:checked={appearanceSettings.compactMode}
					class="w-5 h-5 rounded"
				/>
			</label>

			<label class="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 cursor-pointer">
				<div>
					<p class="text-sm font-medium text-white">Show Animations</p>
					<p class="text-xs text-gray-400">Enable UI animations and transitions</p>
				</div>
				<input
					type="checkbox"
					bind:checked={appearanceSettings.showAnimations}
					class="w-5 h-5 rounded"
				/>
			</label>
		</div>
	</div>
</div>
