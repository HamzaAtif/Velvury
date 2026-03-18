module.exports = [
"[project]/Desktop/velvury-festive-style-main/src/components/EidCountdown.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "EidCountdown",
    ()=>EidCountdown
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$velvury$2d$festive$2d$style$2d$main$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/velvury-festive-style-main/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$velvury$2d$festive$2d$style$2d$main$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/velvury-festive-style-main/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$velvury$2d$festive$2d$style$2d$main$2f$node_modules$2f$date$2d$fns$2f$differenceInDays$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/velvury-festive-style-main/node_modules/date-fns/differenceInDays.js [app-ssr] (ecmascript)");
"use client";
;
;
;
function EidCountdown() {
    const [days, setDays] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$velvury$2d$festive$2d$style$2d$main$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$velvury$2d$festive$2d$style$2d$main$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        // Target Eid date: March 21, 2026
        const targetDate = new Date("2026-03-21T00:00:00+05:00");
        const today = new Date();
        const diff = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$velvury$2d$festive$2d$style$2d$main$2f$node_modules$2f$date$2d$fns$2f$differenceInDays$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["differenceInDays"])(targetDate, today);
        setDays(diff > 0 ? diff : 0);
    }, []);
    if (days === null) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$velvury$2d$festive$2d$style$2d$main$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "bg-[#800000] text-center py-2 px-4 shadow-sm text-white",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$velvury$2d$festive$2d$style$2d$main$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "font-medium text-sm sm:text-base",
            children: [
                "✨ Only ",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$velvury$2d$festive$2d$style$2d$main$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "font-bold text-[#D4AF37]",
                    children: [
                        days,
                        " days"
                    ]
                }, void 0, true, {
                    fileName: "[project]/Desktop/velvury-festive-style-main/src/components/EidCountdown.tsx",
                    lineNumber: 22,
                    columnNumber: 16
                }, this),
                " until Eid – ",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$velvury$2d$festive$2d$style$2d$main$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "font-bold",
                    children: "40% OFF Specials!"
                }, void 0, false, {
                    fileName: "[project]/Desktop/velvury-festive-style-main/src/components/EidCountdown.tsx",
                    lineNumber: 22,
                    columnNumber: 90
                }, this),
                " ✨"
            ]
        }, void 0, true, {
            fileName: "[project]/Desktop/velvury-festive-style-main/src/components/EidCountdown.tsx",
            lineNumber: 21,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/Desktop/velvury-festive-style-main/src/components/EidCountdown.tsx",
        lineNumber: 20,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=Desktop_velvury-festive-style-main_src_components_EidCountdown_tsx_cfcb3768._.js.map