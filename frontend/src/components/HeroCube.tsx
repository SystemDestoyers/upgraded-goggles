"use client";
import dynamic from "next/dynamic";
/** Lazy-loads the Three.js cube so it never blocks first paint / SEO HTML. */
const PixelCube = dynamic(() => import("./PixelCube"), { ssr: false });
export default function HeroCube() { return <PixelCube />; }
