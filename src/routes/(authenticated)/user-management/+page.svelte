<script lang="ts">
	import SectionHeading from "$lib/components/SectionHeading/SectionHeading.svelte";
   //import UserManagement from "$lib/components/UserManagement/UserManagement.svelte"; //need to create
    import type{Role, UserData} from '$lib/interfaces/users.interface.js';

    export let data;   //this is returned data from load method
    const users: UserData[] = data.userData as UserData[];
   // const roles: Role[] = data.roleData as Role[];
</script>

<SectionHeading heading='User Management'/>
<!-- <UserManagement rolesData={roles} userData={users} currentUserId={data.user}/> -->
<div>User management contents</div>
