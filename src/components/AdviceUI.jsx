import { useState } from "react";
import Advice from "./Advice";
import axios from "axios";

const AdviceUI = () => {
  const [advice, setAdvice] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isDisabled, setIsDisabled] = useState(false);
  const [error, setError] = useState(null);

  const getAdvice = async () => {
    try {
      setIsLoading(true);
      setIsDisabled(true);
      setError(null);

      const API_URL = import.meta.env.VITE_ADVICE_API_URL;
      const response = await axios.get(API_URL);
      const adviceData = response.data.slip.advice;

      setAdvice(adviceData);
    } catch (error) {
      setError("Failed to fetch advice. Please try again.");
    } finally {
      setIsLoading(false);

      // Enable the button after 2 seconds
      setTimeout(() => {
        setIsDisabled(false);
      }, 2000);
    }
  };
  return (
    <main className="min-h-screen px-2.5 bg-black text-white grid place-items-center">
      {/* Container */}
      <section className="w-full max-w-150 min-w-75 py-7 px-5 text-center border-2 rounded-2xl">
        {/* Title */}
        <h1 className="text-2xl font-bold mb-5">Get Random Advice</h1>
        {/* Advice */}
        <article className="py-3 px-2 border rounded-2xl">
          {isLoading ? (
            <p role="status">loading advice...</p>
          ) : error ? (
            <p role="alert">{error}</p>
          ) : (
            <Advice advice={advice} />
          )}
        </article>
        {/* Button */}
        <button
          className="w-28 mt-2.5 py-1.5 font-bold border-2 rounded-2xl cursor-pointer hover:bg-white hover:text-black disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={getAdvice}
          disabled={isLoading || isDisabled}
        >
          {isLoading
            ? "loading..."
            : isDisabled
              ? "Please wait..."
              : "Get Advice"}
        </button>
      </section>
    </main>
  );
};

export default AdviceUI;

// // AI generated design

// import { useCallback, useEffect, useRef, useState } from "react";
// import axios from "axios";
// import Advice from "./Advice";

// const AdviceUI = () => {
//   const [advice, setAdvice] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   const controllerRef = useRef(null);

//   const fetchAdvice = useCallback(async () => {
//     // Cancel the previous request if one exists.
//     controllerRef.current?.abort();

//     const controller = new AbortController();
//     controllerRef.current = controller;

//     try {
//       setLoading(true);
//       setError(null);

//       const response = await axios.get(
//         import.meta.env.VITE_ADVICE_API_URL,
//         {
//           signal: controller.signal,
//           timeout: 10000,
//         }
//       );

//       setAdvice(response.data.slip.advice);
//     } catch (err) {
//       if (err.code === "ERR_CANCELED") {
//         return;
//       }

//       setError("Unable to fetch advice. Please try again.");
//     } finally {
//       if (!controller.signal.aborted) {
//         setLoading(false);
//       }
//     }
//   }, []);

//   // Fetch advice when the component mounts.
//   useEffect(() => {
//     fetchAdvice();

//     return () => {
//       controllerRef.current?.abort();
//     };
//   }, [fetchAdvice]);

//   return (
//     <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080b18] px-4 py-12 text-white">

//       {/* Background effects */}
//       <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-purple-600/20 blur-[120px]" />

//       <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />

//       {/* Main content */}
//       <section className="relative z-10 w-full max-w-2xl">

//         {/* Header */}
//         <header className="mb-10 text-center">
//           <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-purple-400/20 bg-purple-500/10 px-4 py-2 text-sm font-medium text-purple-300">
//             <span className="h-2 w-2 animate-pulse rounded-full bg-purple-400" />
//             Your daily dose of wisdom
//           </div>

//           <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
//             Advice<span className="text-purple-400">Flow.</span>
//           </h1>

//           <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
//             A little wisdom can change your entire perspective.
//           </p>
//         </header>

//         {/* Advice card */}
//         <div className="rounded-[2rem] border border-white/10 bg-white/[0.02] p-3 shadow-2xl shadow-black/30 sm:p-5">

//           {/* Card header */}
//           <div className="mb-5 flex items-center justify-between px-2 pt-2">
//             <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">
//               Today's Inspiration
//             </span>

//             <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-400">
//               Stay Inspired
//             </span>
//           </div>

//           {/* Content */}
//           <div className="min-h-64 flex items-center justify-center">

//             {loading ? (
//               <div
//                 className="flex flex-col items-center gap-4 py-12"
//                 role="status"
//               >
//                 <div className="h-10 w-10 animate-spin rounded-full border-4 border-purple-400/20 border-t-purple-400" />

//                 <p className="text-sm text-slate-400">
//                   Finding some wisdom for you...
//                 </p>
//               </div>
//             ) : error ? (
//               <div className="py-12 text-center">
//                 <div className="mb-4 text-4xl">⚠️</div>

//                 <p className="font-medium text-red-400">
//                   Something went wrong!
//                 </p>

//                 <p className="mt-2 text-sm text-slate-400">
//                   {error}
//                 </p>

//                 <button
//                   onClick={fetchAdvice}
//                   className="mt-6 rounded-xl border border-red-400/20 bg-red-500/10 px-5 py-2.5 text-sm font-semibold text-red-300 transition hover:bg-red-500/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-400"
//                 >
//                   Try Again
//                 </button>
//               </div>
//             ) : (
//               <Advice advice={advice} />
//             )}

//           </div>

//           {/* Generate button */}
//           <div className="mt-5 px-1 pb-1">
//             <button
//               onClick={fetchAdvice}
//               disabled={loading}
//               className="group flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-4 font-semibold text-white shadow-lg shadow-purple-900/30 transition duration-300 hover:-translate-y-0.5 hover:from-purple-500 hover:to-blue-500 hover:shadow-purple-500/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-400 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
//             >
//               <span>
//                 {loading ? "Generating..." : "Generate Another Advice"}
//               </span>

//               <span
//                 className={`text-xl transition-transform ${loading ? "" : "group-hover:rotate-180"}`}
//               >
//                 ↻
//               </span>
//             </button>
//           </div>

//         </div>

//         {/* Footer */}
//         <footer className="mt-8 text-center">
//           <p className="text-xs text-slate-500">
//             Made with <span className="text-purple-400">♥</span> and a little wisdom.
//           </p>
//         </footer>

//       </section>
//     </main>
//   );
// };

// export default AdviceUI;
