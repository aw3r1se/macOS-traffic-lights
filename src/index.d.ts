/**
 * Each export resolves to whatever your bundler's SVG loader returns for an
 * `import` of a `.svg` file. With the most common setups (Vite, webpack
 * `asset/resource`, etc.) that is a URL `string`, which is what these types
 * assume. If you use a loader that returns something else (e.g. SVGR returns a
 * React component), cast the imports accordingly.
 */
declare const unfocused: string;
declare const unfocusedBusy: string;

declare const closeDefault: string;
declare const closeHover: string;
declare const closeActive: string;
declare const closeBusy: string;

declare const minimizeDefault: string;
declare const minimizeHover: string;
declare const minimizeActive: string;

declare const maximizeDefault: string;
declare const maximizeHover: string;
declare const maximizeActive: string;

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

export interface ButtonStates {
    default: string;
    hover: string;
    active: string;
}

export interface CloseButtonStates extends ButtonStates {
    /** The window has a running process (a dot in the button) */
    busy: string;
}

export interface TrafficLights {
    unfocused: string;
    /** Close button of an unfocused window with a running process */
    unfocusedBusy: string;
    close: CloseButtonStates;
    minimize: ButtonStates;
    maximize: ButtonStates;
}

export declare const trafficLights: TrafficLights;

export default trafficLights;
