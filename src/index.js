import unfocused from '../svg/unfocused.svg';
import unfocusedBusy from '../svg/unfocused-busy.svg';

import closeDefault from '../svg/close/default.svg';
import closeHover from '../svg/close/hover.svg';
import closeActive from '../svg/close/active.svg';
import closeBusy from '../svg/close/busy.svg';

import minimizeDefault from '../svg/minimize/default.svg';
import minimizeHover from '../svg/minimize/hover.svg';
import minimizeActive from '../svg/minimize/active.svg';

import maximizeDefault from '../svg/maximize/default.svg';
import maximizeHover from '../svg/maximize/hover.svg';
import maximizeActive from '../svg/maximize/active.svg';

export {
    unfocused,
    unfocusedBusy,
    closeDefault,
    closeHover,
    closeActive,
    closeBusy,
    minimizeDefault,
    minimizeHover,
    minimizeActive,
    maximizeDefault,
    maximizeHover,
    maximizeActive,
};

/**
 * All traffic lights grouped by button and state, for convenient access:
 * `trafficLights.close.hover`, `trafficLights.unfocused`, etc.
 */
export const trafficLights = {
    unfocused,
    unfocusedBusy,
    close: {
        default: closeDefault,
        hover: closeHover,
        active: closeActive,
        busy: closeBusy,
    },
    minimize: {
        default: minimizeDefault,
        hover: minimizeHover,
        active: minimizeActive,
    },
    maximize: {
        default: maximizeDefault,
        hover: maximizeHover,
        active: maximizeActive,
    },
};

export default trafficLights;
