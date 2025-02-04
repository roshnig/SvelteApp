<script lang="ts">
	import { page } from "$app/stores";
	import SiteTitle from "../site-title/SiteTitle.svelte";
    import UserProfileIcon from 'svelte-material-icons/Account.svelte';
    import NotificationIcon from 'svelte-material-icons/BellBadgeOutline.svelte';
    import AccessIcon from 'svelte-material-icons/AccessPoint.svelte';
    import AccountIcon from 'svelte-material-icons/AccountBox.svelte';
	import SwitchTheme from "../SwitchTheme/SwitchTheme.svelte";

    //export let userroles = $page.data.roles;  //make user management page visible only for admin role users
    // isUserManagementVisible = userroles.includes('ROLE_ADMIN') ? true : false;

    let isProfileDropdownOpen = false;

    let menuIcons = [
        {
            "id" : 1,
            "title": "Access",
            "icon": "AccessIcon",
            "route": "/testpage"
        },
        {
            "id" : 2,
            "title": "Clients",
            "icon": "AccountIcon",
            "route": "/my-clients"
        }
    ]

    // @ts-expect-error
    const handleDropdownFocusLoss = ({relatedTarget, currentTarget}) => {
        if(relatedTarget instanceof HTMLElement && currentTarget.contains(relatedTarget)) return;
        isProfileDropdownOpen = false;
    }

    const handleProfileClick = () => {
        isProfileDropdownOpen = !isProfileDropdownOpen;
    }

</script>
<nav class="flex justify-between">
 <SiteTitle/>
 <div class="flex-1 flex items-start justify-center gap-4">
    {#each menuIcons as item}
      {@const iconIsAccessIcon = item.icon === 'AccessIcon'}
      {@const iconIsAccountIcon = item.icon === 'AccountIcon'}
      <div class="group ">
        <a href="{item.route}" class="relative inline-flex" data-sveltekit-preload-data='off'>
            <div
               role='button'
               aria-label="{item.title} button"
               class="bg-transparent border-0 pt-3 hover:bg-transparent hover:animate-pulse"
               on:focusout={handleDropdownFocusLoss}
               >
               <!-- set icons -->
                {#if iconIsAccessIcon}
                    <AccessIcon viewBox='0 0 24 24' height='24' width='24'/>
                {/if}
                 {#if iconIsAccountIcon}
                    <AccountIcon viewBox='0 0 24 24' height='24' width='24'/>
                {/if}
            </div>
            <div class="opacity-0 group-hover:opacity-100 bg-base-300 text-xs absolute left-1/2 -translate-x-1/2 text-nowrap top-full">
               {item.title}
            </div>
        </a>
      </div>
        
    {/each}
 </div>
 <div class="flex-1 flex justify-end">
    <!-- Profile -->
     <div class="dropdown pr-0 pl-0 z-10" on:focusout={handleDropdownFocusLoss}>
        <button
           aria-label="profile button"
           class="bg-transparent border-0 p-3 hover:bg-transparent hover:animate-pulse"
           type='button'
           on:click={handleProfileClick}
        >
            <UserProfileIcon viewBox='0 0 24 24' height='24' width='24'/>
        </button>
        <ul 
          class="dropdown-content bg-base-300 z-10"
          style:visibility={isProfileDropdownOpen ? 'visible': 'hidden'}
        >
           <a href="/profile">
             <li 
                class="text-left text-sm bg-base-300 p-2 hover:text-custom-text-hover"
             >
                Profile
             </li>
           </a>
           <a href="/settings">
             <li 
                class="text-left text-sm bg-base-300 p-2 hover:text-custom-text-hover"
             >
                Settings
             </li>
           </a>
           <a href="/user-management">
             <li 
                class="text-left text-sm bg-base-300 p-2 hover:text-custom-text-hover"
             >
                User Management
             </li>
           </a>
           <a href="/logout">
             <li 
                class="text-left text-sm bg-base-300 p-2 hover:text-custom-text-hover"
             >
                Logout
             </li>
           </a>
        </ul>
     </div>

    <!-- Theme Switch --> 
     <SwitchTheme/>
    <!-- Notification -->

     <div
        class="dropdown dropdown-end p-3"
        on:focusout={handleDropdownFocusLoss}
     >
        <button>
            <div class="indicator">
                <!-- Placeholder for number of notifications-->
                 <span class="indicator-item badge badge-warning">3</span>
                 <div class="grid place-items-center hover:animate-pulse">
                    <NotificationIcon viewBox='0 0 24 24' height='24' width='24'/>
                 </div>
            </div>
        </button>
     </div>
 </div>
</nav>