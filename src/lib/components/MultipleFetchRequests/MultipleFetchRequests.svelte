<script lang="ts">
	import type { UserDataType } from '$lib/interfaces/userData.interface';
    // import {userDataStore} from '$lib/stores/userDataStore'
     import {testStore} from '$lib/stores/testStore';
    
    // We will call an api again and again if it has next page (in res keep checking if next page exists)
    // call same endpoint multiple times - we were required to fetch data for map. But api endpoint is returning multiple pages. 
    // So we have fetched page data one by one and stored data in store
    
    const fetchAllPagesData = async () => {
        let results: any[] = []; // will have data for all pages-  set this fetched api data in userData store

        const callEndPoint = async (page: number = 0) => {
            const response = await fetch (`?/userdata?page=${page}`, {method: 'GET'});      
            if(response.ok){
               try{
                   const body = await response.json();
                   results = [...results, ...body.results]; //need to append on existing fetched data
                   if(body.pageData.hasNext){
                    await callEndPoint(body.pageData.page + 1) // if has next page, keep calling api again
                   }
                }catch (error){
                    console.error(error)
                }
             }
          }
       await callEndPoint();  //call above function to fetch data for all pages
      // $userDataStore = results  // set data in store - commented because i am not using correct data types here so giving error
       $testStore = results;
   }
</script>
<div>
    I can fetch data for all pages in any endpoint
</div>