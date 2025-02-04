<script lang="ts">

    //here requirement was when we started some process (using run btn), it provided us runID.
    //But this process is running in backgroud and we have endpoint to check its status (process has
    // - Started, Failed, Terminated or Done). every 30 secs we were calling this api to check status of process.
    //when status is 'Done', we need to do other stuff, like enable some btn etc.

    import {testStore} from '$lib/stores/testStore';

    let runId = '123'; // we will get this id in the process of run btn which we will store somewhere and we will check staus for this id every 30 secs
    $:status = ''; // status of process - COMPLETE, DONE, TERMINATED, FAILED
    $: rerunPoll = true;

    const getStatusOfRun = async() => {
        if( !runId || status == "FAILED" || status == "TERMINATED" || status == "DONE"){
            rerunPoll = false; //if runId is blank or any above status returned then no need to call api endpont again for status check
            return;
        }
        //if not above scenario, need to call below api every 30 seconds
        const response = await fetch(`/?myendpoint/${runId}`, {method: 'GET'});
        const json = await response.json();
        status = json.status;
        if( status == "FAILED" || status == "TERMINATED" || status == "DONE") rerunPoll = false;          
        else rerunPoll = true;
    }

    let interval:NodeJS.Timeout;

    const setPoll = (seconds: number = 30) => {
       if(!interval && rerunPoll){
          interval = setInterval(() => {
            getStatusOfRun();  //at line 22, we are setting current status returned from api

            if(!runId || !rerunPoll){
                clearInterval(interval);
                interval = null;
            }
          }, seconds * 1000);
       }
    }

    //Below method will keep calling these methods in background and keep updating status until runId is not cleared
    $: if(runId){
        getStatusOfRun();
        setPoll();
    }
</script>

<div>
    I will keep calling api in the background every 30 seconds
</div>