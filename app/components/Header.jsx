// "use client";

// import { useEffect, useRef, useState } from "react";
// import { useRouter } from "next/navigation";
// import Image from "next/image";
// import Link from "next/link";

// import CartSidebar from "../components/CartSidebar";
// import { useCart } from "../providers/CartProvider";
// import api from "../utils/apiInstance";

// import { UserCircleIcon } from "@heroicons/react/24/outline";

// /* ---------- UTILS ---------- */
// const slugify = (text = "") =>
//   text
//     .toLowerCase()
//     .replace(/&/g, "and")
//     .replace(/[^a-z0-9]+/g, "-")
//     .replace(/(^-|-$)+/g, "");

// export default function Header() {
//   const [menuData, setMenuData] = useState([]);
//   const [menuLoading, setMenuLoading] = useState(true);
//   const [token, setToken] = useState(null);

//   // ✅ ONLY STATE FOR DROPDOWN
//   const [activeMenu, setActiveMenu] = useState(null);

//   const { count, cartOpen, setCartOpen } = useCart();
//   const router = useRouter();
//   const dropdownRef = useRef(null);

//   /* ---------- TOKEN ---------- */
//   useEffect(() => {
//     if (typeof window !== "undefined") {
//       setToken(localStorage.getItem("token"));
//     }
//   }, []);

//   /* ---------- FETCH MENU ---------- */
//   useEffect(() => {
//     async function fetchMenu() {
//       try {
//         setMenuLoading(true);
//         const res = await api.get("ecom/menu");
//         setMenuData(Array.isArray(res?.data) ? res.data : []);
//       } catch {
//         setMenuData([]);
//       } finally {
//         setMenuLoading(false);
//       }
//     }
//     fetchMenu();
//   }, []);

//   /* ---------- CLOSE ON OUTSIDE CLICK ---------- */
//   useEffect(() => {
//     const close = (e) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
//         setActiveMenu(null);
//       }
//     };
//     document.addEventListener("mousedown", close);
//     return () => document.removeEventListener("mousedown", close);
//   }, []);

//   const visibleMenus = menuData.slice(0, 6);
//   const extraMenus = menuData.slice(6);

//   return (
//     <>
//       <header className="sticky top-0 z-40 bg-white shadow-sm">
//         <div className="max-w-[1400px] mx-auto px-4">
//           <div className="flex items-center justify-between py-4">

//             {/* LOGO */}
//             <Link href="/">
//               <Image src="/image.png" alt="Logo" width={120} height={80} />
//             </Link>

//             {/* ===== NAV ===== */}
//             <nav
//               ref={dropdownRef}
//               className="hidden lg:flex gap-8 uppercase text-sm font-bold"
//             >
//               {menuLoading ? (
//                 <div>Loading...</div>
//               ) : (
//                 <>
//                   {visibleMenus.map((menu) => (
//                     <div key={menu.key} className="relative">

//                       {/* CLICK BUTTON */}
//                       <span
//                         onClick={() =>
//                           setActiveMenu((prev) =>
//                             prev === menu.key ? null : menu.key
//                           )
//                         }
//                         className="cursor-pointer"
//                       >
//                         {menu.label}
//                       </span>

//                       {/* DROPDOWN */}
//                       {activeMenu === menu.key &&
//                         menu.items?.length > 0 && (
//                           <div className="absolute top-full left-0 mt-2 bg-white shadow-lg z-50">
//                             <ul className="p-3 min-w-[180px]">
//                               {menu.items.map((item) => (
//                                 <li key={item}>
//                                   <Link
//                                     href={`/collections?category=${slugify(item)}`}
//                                     className="block px-3 py-2 hover:bg-gray-100"
//                                   >
//                                     {item}
//                                   </Link>
//                                 </li>
//                               ))}
//                             </ul>
//                           </div>
//                         )}
//                     </div>
//                   ))}

//                   {/* MORE MENU */}
//                   {extraMenus.length > 0 && (
//                     <div className="relative">
//                       <span
//                         onClick={() =>
//                           setActiveMenu((prev) =>
//                             prev === "more" ? null : "more"
//                           )
//                         }
//                         className="cursor-pointer"
//                       >
//                         More
//                       </span>

//                       {activeMenu === "more" && (
//                         <div className="absolute top-full left-0 mt-2 bg-white shadow-lg z-50">
//                           <ul className="p-3 min-w-[180px]">
//                             {extraMenus.map((menu) => (
//                               <li key={menu.key} className="px-3 py-2">
//                                 {menu.label}
//                               </li>
//                             ))}
//                           </ul>
//                         </div>
//                       )}
//                     </div>
//                   )}
//                 </>
//               )}
//             </nav>

//             {/* RIGHT SIDE */}
//             <div className="flex items-center gap-4">
//               <button
//                 onClick={() => !token && router.push("/account/login")}
//               >
//                 <UserCircleIcon className="w-6 h-6" />
//               </button>

//               <button onClick={() => setCartOpen(true)} className="relative">
//                 <img src="/cart-shopping-svgrepo-com.svg" className="w-5" />
//                 {count > 0 && (
//                   <span className="absolute -top-2 -right-2 bg-black text-white w-5 h-5 rounded-full text-xs flex items-center justify-center">
//                     {count}
//                   </span>
//                 )}
//               </button>
//             </div>

//           </div>
//         </div>
//       </header>

//       <CartSidebar open={cartOpen} onClose={() => setCartOpen(false)} />
//     </>
//   );
// }
