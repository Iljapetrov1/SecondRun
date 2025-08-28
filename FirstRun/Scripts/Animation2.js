// Keep these lines for a best effort IntelliSense of Visual Studio 2017 and higher.
/// <reference path="./../../Packages/Beckhoff.TwinCAT.HMI.Framework.14.3.212/runtimes/native1.12-tchmi/TcHmi.d.ts" />

(function (/** @type {globalThis.TcHmi} */ TcHmi) {
    var Functions;
    (function (/** @type {globalThis.TcHmi.Functions} */ Functions) {
        var FirstRun;
        (function (FirstRun) {
            function Animation2(par1) {
                <svg width="440" height="440" viewBox="0 0 440 440" role="img" aria-label="Animated dotted line with a dot moving left to right and looping back">
                <!-- Dotted baseline -->
        <line x1="20" y1="20" x2="420" y2="20"
                stroke="var(--line)" stroke-width="6" stroke-linecap="round"
                stroke-dasharray="2 14" />
    <circle r="9" cx="20" cy="20" fill="var(--accent)">
    <!-- Left -> right, then hard reset to start -->
    <animate attributeName="cx"
                from="20" to="420"
                dur="2s"
                repeatCount="indefinite" />
</circle>
 
 
<line x1="420" y1="20" x2="420" y2="420"
                stroke="var(--line)" stroke-width="6" stroke-linecap="round"
                stroke-dasharray="2 14" />
    <circle r="9" cx="420" cy="20" fill="var(--accent)">
    <!-- Left -> right, then hard reset to start -->
    <animate attributeName="cy"
                from="20" to="420"
                dur="2s" begin="2s"
                repeatCount="indefinite" />
</circle>
</svg>
            }
            FirstRun.Animation2 = Animation2;
        })(FirstRun = Functions.FirstRun || (Functions.FirstRun = {}));
    })(Functions = TcHmi.Functions || (TcHmi.Functions = {}));
})(TcHmi);
TcHmi.Functions.registerFunctionEx('Animation2', 'TcHmi.Functions.FirstRun', TcHmi.Functions.FirstRun.Animation2);
