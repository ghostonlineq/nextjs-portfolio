// "use client";

// import Link from "next/link";
// import { usePathname } from "next/navigation";

// const menus = [
//   { label: "Home", href: "#" },
//   { label: "About", href: "#about" },
//   { label: "Projects", href: "#projects" },
//   { label: "Contact", href: "#contact" },
// ];

// export default function Navbar() {
//   const pathname = usePathname();

//   return (
//     <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-black/70 backdrop-blur-xl">
//       <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">
//         <Link href="/" className="text-xl font-bold text-white">
//           DEV<span className="text-cyan-400">.</span>
//         </Link>

//         <div className="flex gap-8">
//           {menus.map((menu) => {
//             const active = pathname === menu.href;

//             return (
//               <Link
//                 key={menu.href}
//                 href={menu.href}
//                 className={
//                   active ? "text-cyan-400" : "text-zinc-400 hover:text-white"
//                 }
//               >
//                 {menu.label}
//               </Link>
//             );
//           })}
//         </div>
//       </div>
//     </nav>
//   );
// }
