<script lang="ts">
	import { AlertStatus } from '$lib/enums/AlertStatus.enum';
    import {twMerge} from 'tailwind-merge';

    export let message = '';
    export let status:AlertStatus = AlertStatus.Info;
    export let maxWidth: string|null = null;

    let alertClass = '';
    let colourClass = '';
    let messagePrefix = '';

    $: {
        switch (status) {
            case AlertStatus.Info:
                messagePrefix = AlertStatus.Info;
                colourClass = 'bg-accent';
                break;
            case AlertStatus.Success:
                messagePrefix = AlertStatus.Success;
                colourClass = 'bg-success';
                break;
            case AlertStatus.Warning:
                messagePrefix = AlertStatus.Warning;
                colourClass = 'bg-warning';
                break;
            case AlertStatus.Error:
                messagePrefix = AlertStatus.Error;
                colourClass = 'bg-error';
                break;
            default:
                break;
        }
    }

    $: alertClass = twMerge(
        colourClass,
        'w-full min-h-7 p-2 flex items-center justify-center text-black font-medium'
    )

</script>

<div
   class={alertClass}
   style:max-width={maxWidth}
   role='alert'
   aria-live="assertive"
   aria-atomic="true"
>
    <p>{messagePrefix}: {message}</p>
</div>