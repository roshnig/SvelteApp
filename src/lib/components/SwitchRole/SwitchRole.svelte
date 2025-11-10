<script lang="ts">
    import {selectedRole} from "$lib/stores/themeStore";
    import {Role} from "$lib/enums/Role.enum";

    const selectRole = (chosenRole: Role) => {
        selectedRole.set(chosenRole);
    }

    const roleOptions = Object.values(Role);
</script>

<div class="dropdown z-10 w-24">
    <div tabindex="0" role="button" class="btn-normal p-3 pr-0 bg-transparent border-0 hover:bg-transparent hover:animate-pulse">
        {$selectedRole}
    </div>
    <ul class="dropdown-content bg-base-300 w-36" >
       {#each roleOptions as role}
         <li class="bg-transparent border-0 hover:bg-transparent hover:text-custom-text-hover pl-4 pb-2">
           <a role="button" tabindex="0" href="/" on:click={() => selectRole(role)}>{role}</a>
         </li>
       {/each}
    </ul>
</div>