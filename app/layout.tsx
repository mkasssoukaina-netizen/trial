import type { Metadata } from 'next';
import { Cormorant_Garamond, Manrope } from 'next/font/google';
import './globals.css';
import './parity.css';
const display=Cormorant_Garamond({subsets:['latin'],variable:'--font-display'});
const sans=Manrope({subsets:['latin'],variable:'--font-sans'});
export const metadata:Metadata={title:'Hop & Go | Brasserie internationale à Saint-Gilles',description:'Cuisine internationale, pizzas maison et terrasse à la Place Victor Horta.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="fr"><body className={`${display.variable} ${sans.variable}`}>{children}</body></html>}
